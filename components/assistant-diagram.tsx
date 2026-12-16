import { FileText, GitBranch, MessageCircleQuestionMark, TextCursorInput } from 'lucide-react'

export function AssistantDiagram() {
  return (
    <figure className="w-full max-w-xl justify-self-center rounded-3xl border border-border bg-secondary px-3 py-7 text-center sm:px-6 sm:py-9">
      <figcaption>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Personal AI Portfolio</h2>
        <p className="mx-auto mt-2 max-w-[38ch] text-[0.9375rem] leading-relaxed text-balance text-muted-foreground">
          <span className="sr-only">You ask a question. </span>
          For context, the assistant can search my CV or read project files on GitHub when needed.
        </p>
      </figcaption>
      <div aria-hidden="true" className="mt-7 text-sm font-semibold sm:text-base">
        <div className="flex items-center justify-center gap-2">
          <MessageCircleQuestionMark className="size-5 text-primary" />
          Your question
        </div>
        <div className="relative mx-auto my-2 grid h-48 max-w-[60vw] grid-cols-3 items-center sm:h-56 sm:max-w-sm">
          <svg
            className="absolute inset-0 size-full text-primary"
            viewBox="0 0 360 224"
            preserveAspectRatio="none"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <path vectorEffect="non-scaling-stroke" d="M180 0V221m-6-7 6 7 6-7" />
            <path
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
              d="M180 22C180 55 60 12 60 65M180 22C180 55 300 12 300 65
                 M60 159C60 212 180 169 180 202M300 159C300 212 180 169 180 202"
            />
            <circle cx="180" cy="22" r="4" fill="currentColor" />
            <circle cx="180" cy="202" r="4" fill="currentColor" />
          </svg>
          <div>
            <FileText className="mx-auto mb-2 size-7 text-primary" />
            CV
          </div>
          <span className="relative bg-secondary py-2 text-primary">If needed</span>
          <div>
            <GitBranch className="mx-auto mb-2 size-7 text-primary" />
            GitHub
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <TextCursorInput className="size-5 text-primary" />
          Streaming answer
        </div>
      </div>
      <p className="sr-only">The answer appears progressively as the assistant writes it.</p>
    </figure>
  )
}
