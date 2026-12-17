'use client'

import { memo, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { DefaultChatTransport, type UIMessage } from 'ai'
import { useChat } from '@ai-sdk/react'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowDown, ArrowUp, FileText, GitBranch, MessageCircleQuestionMark, X } from 'lucide-react'
import ReactMarkdown, { type Components } from 'react-markdown'
import styles from './portfolio-chat.module.css'

const SESSION_STORAGE_KEY = 'portfolio-chat-session-id'
const MAX_LENGTH = 1000
const examples = [
  { icon: GitBranch, question: 'How does this assistant use GitHub?' },
  { icon: FileText, question: 'What business applications has Noureddine worked on?' },
]

export type PortfolioChatVariant = 'modal' | 'embedded'
export type PortfolioChatProps = {
  variant?: PortfolioChatVariant
  initialOpen?: boolean
}

function getSessionId() {
  const stored = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
  if (stored) return stored
  const id = crypto.randomUUID()
  window.sessionStorage.setItem(SESSION_STORAGE_KEY, id)
  return id
}

function messageText(message: UIMessage) {
  return message.parts.map((part) => part.type === 'text' ? part.text : '').join('')
}

type Turn = { draft: string; start: number }
type FinishedTurn = Turn & { answerId: string; partial: boolean }

function useConversation(log: React.RefObject<HTMLDivElement | null>) {
  const [sessionId, setSessionId] = useState('')
  const [input, setInput] = useState('')
  const [historyLoading, setHistoryLoading] = useState(true)
  const [historyError, setHistoryError] = useState(false)
  const pending = useRef<Turn | null>(null)
  const [finished, setFinished] = useState<FinishedTurn | null>(null)
  const [outcome, setOutcome] = useState<'empty' | 'partial' | 'complete' | null>(null)
  const [partialIds, setPartialIds] = useState<ReadonlySet<string>>(() => new Set())

  useEffect(() => setSessionId(getSessionId()), [])

  const transport = useMemo(() => new DefaultChatTransport({
    api: '/api/chat',
    prepareSendMessagesRequest: ({ messages }) => ({
      body: { sessionId, question: messageText(messages[messages.length - 1]) },
    }),
    fetch: async (input, init) => {
      const response = await fetch(input, init)
      if (response.status === 429) throw new Error('Rate limit')
      if (response.status === 400) throw new Error('Request error')
      return response
    },
  }), [sessionId])

  const { messages, setMessages, sendMessage, status, error, clearError } = useChat({
    id: sessionId || 'portfolio-chat',
    transport,
    onFinish({ message, isError, isAbort, finishReason }) {
      const turn = pending.current
      if (!turn) return
      setFinished({
        ...turn,
        answerId: message.id,
        partial: isError || isAbort || finishReason === 'error' || finishReason === 'length',
      })
    },
  })

  // Tools, empty text parts and filtered Markdown can all leave the turn
  // without readable text. Inspect only the final rendered reply, even when closed.
  useLayoutEffect(() => {
    if (!finished) return
    const answer = log.current?.lastElementChild
    if (answer?.getAttribute('data-answer-id') !== finished.answerId || !answer.textContent?.trim()) {
      setMessages((current) => current.slice(0, finished.start))
      setInput(finished.draft)
      setOutcome('empty')
    } else if (finished.partial) {
      setPartialIds((ids) => new Set(ids).add(finished.answerId))
      setOutcome('partial')
    } else {
      setOutcome('complete')
    }
    setFinished(null)
  }, [finished, log, setMessages])

  useEffect(() => {
    if (!sessionId) return
    const controller = new AbortController()
    fetch(`/api/chat?sessionId=${encodeURIComponent(sessionId)}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('History')
        return response.json()
      })
      .then((history: UIMessage[]) => {
        if (!Array.isArray(history) || history.some((message) => !Array.isArray(message?.parts))) {
          throw new Error('Invalid history')
        }
        if (!controller.signal.aborted) setMessages(history)
      })
      .catch(() => {
        if (!controller.signal.aborted) setHistoryError(true)
      })
      .finally(() => {
        if (!controller.signal.aborted) setHistoryLoading(false)
      })
    return () => controller.abort()
  }, [sessionId, setMessages])

  const busy = status === 'submitted' || status === 'streaming'
  const canSend = !!sessionId && !historyLoading && !busy && !!input.trim() && input.length <= MAX_LENGTH

  async function submit() {
    if (!canSend || pending.current) return
    pending.current = { draft: input, start: messages.length }
    setOutcome(null)
    clearError()
    setInput('')
    try {
      await sendMessage({ text: input.trim() })
    } finally {
      pending.current = null
    }
  }

  return { messages, historyLoading, historyError, input, setInput, submit, canSend, busy, error, status, outcome, partialIds }
}

const markdownComponents: Components = {
  img: ({ alt }) => alt,
  a: ({ href, children }) => href?.trim()
    ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : children,
  h1: ({ children }) => <h3>{children}</h3>,
  h2: ({ children }) => <h3>{children}</h3>,
}

const Message = memo(function Message({ message, partial }: { message: UIMessage; partial: boolean }) {
  const text = messageText(message)
  if (!text.trim()) return null
  return message.role === 'user' ? (
    <div className={styles.question}>
      <span className="sr-only">You asked </span>{text}
    </div>
  ) : (
    <div className={styles.answer} data-answer-id={message.id} role="group" aria-label="Assistant response">
      <ReactMarkdown skipHtml components={markdownComponents}>{text}</ReactMarkdown>
      {partial && <p className={styles.incomplete}>Incomplete answer</p>}
    </div>
  )
})

const Transcript = memo(function Transcript({
  messages, partialIds,
}: { messages: UIMessage[]; partialIds: ReadonlySet<string> }) {
  return messages.map((message) => (
    <Message key={message.id} message={message} partial={partialIds.has(message.id)} />
  ))
})

// Mobile keyboards can shrink the visual viewport without changing 100dvh.
function useDialogViewport(open: boolean) {
  const popup = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const viewport = window.visualViewport
    if (!open || !viewport) return
    function update() {
      if (!viewport || !popup.current) return
      const style = popup.current.style
      style.setProperty('--viewport-top', viewport.scale === 1 ? `${viewport.offsetTop}px` : '0px')
      style.setProperty('--viewport-height', viewport.scale === 1 ? `${viewport.height}px` : '100dvh')
    }
    update()
    viewport.addEventListener('resize', update)
    viewport.addEventListener('scroll', update)
    return () => {
      viewport.removeEventListener('resize', update)
      viewport.removeEventListener('scroll', update)
    }
  }, [open])
  return popup
}

function useReadingPosition(log: React.RefObject<HTMLDivElement | null>, visible: boolean, messages: UIMessage[]) {
  const following = useRef(true)
  const [away, setAway] = useState(false)

  function jump() {
    following.current = true
    setAway(false)
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }

  function track() {
    const el = log.current
    if (!el?.clientHeight) return
    following.current = el.scrollHeight - el.scrollTop - el.clientHeight <= 24
    setAway(!following.current)
  }

  useLayoutEffect(() => {
    if (visible && messages.length && following.current) jump()
  }, [visible, messages, log])

  useLayoutEffect(() => {
    const el = log.current
    if (!visible || !el || !messages.length) return
    const observer = new ResizeObserver(() => {
      if (following.current) jump()
      else track()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible, messages.length, log])

  return { track, jump, away }
}

export function PortfolioChat({ variant = 'modal', initialOpen = false }: PortfolioChatProps) {
  const [open, setOpen] = useState(initialOpen)
  const modal = variant === 'modal'
  const visible = !modal || open
  const dialogId = useId()
  const popup = useDialogViewport(modal && open)
  const hintId = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const log = useRef<HTMLDivElement>(null)
  // The portal sits outside main. Also block scripted focus behind the dialog.
  useLayoutEffect(() => {
    const main = trigger.current?.closest('main')
    if (!open || !main || main.inert) return
    main.inert = true
    return () => { main.inert = false }
  }, [open])

  const {
    messages, historyLoading, historyError, input, setInput, submit, canSend, busy, error, status, outcome, partialIds,
  } = useConversation(log)
  const progress = historyLoading ? 'Loading conversation…'
    : status === 'submitted' ? 'Sending question…'
    : busy ? 'Writing answer…' : ''
  const failure = error?.message === 'Rate limit' ? 'Too many requests. Send your question again later.'
    : error?.message === 'Request error' ? 'Question rejected. Check the wording and try again.'
    : outcome === 'partial' ? 'The answer was interrupted. You can ask again.'
    : error ? 'Could not get an answer. Please try again.'
    : outcome === 'empty' ? 'No answer received. Please try again.' : ''

  useLayoutEffect(() => {
    const el = field.current
    if (!visible || !el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`
  }, [input, visible])

  // A restored draft opens at the top, even when the browser puts the caret at the end.
  useLayoutEffect(() => {
    const el = field.current
    if (outcome === 'empty' && el && el.scrollHeight > el.clientHeight) {
      el.setSelectionRange(0, 0)
    }
  }, [outcome])

  const { track, jump, away } = useReadingPosition(log, visible, messages)

  const panel = (
    <>
      <div className={styles.heading}>
        <MessageCircleQuestionMark className="size-6 text-primary" aria-hidden />
        {modal ? (
          <>
            <Dialog.Title>Portfolio assistant</Dialog.Title>
            <Dialog.Close ref={close} aria-label="Close assistant"><X aria-hidden /></Dialog.Close>
          </>
        ) : <h2>Portfolio assistant</h2>}
      </div>
      <div
        ref={log}
        onScroll={messages.length ? track : undefined}
        className={styles.log}
        role="region"
        aria-label="Conversation"
        tabIndex={0}
      >
        {!historyLoading && !messages.length && !busy && (
          <div className={styles.welcome}>
            <h3>Explore Noureddine’s work</h3>
            <p>Ask about a project, a technical choice or his experience.</p>
            {examples.map(({ icon: Icon, question }) => (
              <button
                key={question}
                type="button"
                onClick={() => {
                  setInput(question)
                  field.current?.focus()
                }}
              >
                <Icon aria-hidden className="size-5 shrink-0 text-primary" />
                {question}
              </button>
            ))}
          </div>
        )}
        <Transcript messages={messages} partialIds={partialIds} />
      </div>
      {away && messages.length > 0 && (
        <button type="button" className={styles.latest} onClick={() => {
          jump()
          log.current?.focus({ preventScroll: true })
        }}>
          <ArrowDown aria-hidden className="size-4" /> <span>Jump to latest</span>
        </button>
      )}
      <div role="status" className={progress ? styles.progress : 'sr-only'}>
        {progress || (outcome === 'complete' ? 'Answer available.' : '')}
      </div>
      <form className={styles.composer} onSubmit={(event) => {
        event.preventDefault()
        if (!canSend) return
        field.current?.focus()
        void submit()
      }}>
        {failure || historyError ? (
          <p role="alert">{failure || 'History unavailable. You can still ask a question.'}</p>
        ) : null}
        <div className={styles.control}>
          <textarea
            ref={field}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.keyCode !== 229) {
                event.preventDefault()
                event.currentTarget.form?.requestSubmit()
              }
            }}
            maxLength={MAX_LENGTH}
            rows={1}
            readOnly={busy || historyLoading}
            placeholder="Ask a question…"
            aria-label="Ask about the portfolio"
            aria-describedby={hintId}
          />
          <button type="submit" disabled={!canSend} aria-label="Send question">
            <ArrowUp aria-hidden />
          </button>
        </div>
        <div className={styles.hint} id={hintId}>
          <span>Enter to send · Shift + Enter for a new line</span>
          {input.length >= 900 && <span>{input.length}/{MAX_LENGTH}</span>}
        </div>
      </form>
    </>
  )

  const surface = `portfolio-intro ${styles.panel}`
  if (!modal) {
    return <section aria-label="Portfolio assistant" className={`${surface} ${styles.embedded}`}>{panel}</section>
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        ref={trigger}
        aria-label="Ask AI about Noureddine"
        aria-controls={dialogId}
        aria-expanded={open}
        className={styles.launcher}
      >
        <MessageCircleQuestionMark aria-hidden className="size-[1.375rem]" />
        <span>Ask AI</span>
      </Dialog.Trigger>
      <Dialog.Portal keepMounted>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup
          ref={popup}
          id={dialogId}
          aria-modal="true"
          className={`${surface} ${styles.modal}`}
          initialFocus={(type) => type === 'touch' || historyLoading || messages.length ? close.current : field.current}
          finalFocus={trigger}
        >
          {panel}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default PortfolioChat
