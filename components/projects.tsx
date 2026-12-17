import { Database, FileCheck2, GitBranch, PanelsTopLeft } from 'lucide-react'

const pipeline = [
  { icon: PanelsTopLeft, action: 'Collect listings', tool: 'Playwright' },
  { icon: FileCheck2, action: 'Validate and clean fields', tool: 'Python' },
  { icon: Database, action: 'Store job offers', tool: 'PostgreSQL' },
]

function RepositoryLink({ repo, project }: { repo: string; project: string }) {
  return (
    <a
      href={`https://github.com/noureddineFatimi/${repo}`}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-flex min-h-11 max-w-full scroll-my-3 items-center gap-2 rounded-sm font-semibold text-primary underline underline-offset-4 hover:decoration-2"
    >
      <GitBranch aria-hidden className="size-5 shrink-0" />
      <span>View {project} on GitHub</span>
    </a>
  )
}

function OfferPipeline() {
  return (
    <figure className="mt-5 rounded-3xl bg-secondary p-5 sm:p-8 lg:row-span-2 lg:mt-0">
      <figcaption className="text-lg font-semibold tracking-tight">From job posting to database</figcaption>
      <ol className="my-5">
        {pipeline.map(({ icon: Icon, action, tool }) => (
          <li
            key={action}
            className="relative flex items-center gap-3 pb-5 last:pb-0 before:absolute before:inset-y-0 before:left-5 before:w-px before:bg-primary first:before:top-5 last:before:bottom-1/2"
          >
            <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-background text-primary">
              <Icon aria-hidden className="size-5" />
            </span>
            <div className="flex grow flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-medium">{action}</span>
              <span className="text-sm text-muted-foreground">{tool}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="border-t border-primary/30 pt-4 text-[0.9375rem] leading-relaxed">
        I plan to use <strong>dbt</strong> to prepare these records for analysis.
      </p>
    </figure>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="work-title" className="portfolio-intro bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <h2 id="work-title" className="border-t pt-10 text-4xl font-bold tracking-[-0.04em] sm:pt-14 sm:text-5xl">
          Selected Work
        </h2>

        <article className="mt-7 grid gap-x-16 sm:mt-10 lg:grid-cols-2">
          <div className="self-end">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">ReKrute Data Platform</h3>
            <p className="mt-3 max-w-[60ch] text-lg leading-relaxed sm:text-xl">
              I built a pipeline that turns job postings from ReKrute into structured records you can query.
            </p>
            <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">
              I used Apache Airflow to coordinate collection and validation so that each
              posting is checked before it reaches PostgreSQL. Docker Compose starts the
              services together.
            </p>
          </div>
          <OfferPipeline />
          <div>
            <RepositoryLink repo="Rekrute-data-platform" project="ReKrute" />
          </div>
        </article>

        <article className="mt-9 grid gap-x-16 gap-y-3 border-t py-9 sm:mt-12 sm:py-12 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">Personal AI Portfolio</h3>
            <p className="mt-3 max-w-[60ch] leading-relaxed">
              I built this Next.js portfolio so visitors can ask about my work, read answers
              as they arrive and pick up a conversation after reloading the page.
            </p>
          </div>
          <div>
            <p className="max-w-[65ch] leading-relaxed text-muted-foreground">
              The browser keeps a session ID in the current tab. I use that ID to retrieve
              the conversation from Redis, so the browser can restore earlier messages
              without sending the full exchange with each question.
            </p>
            <RepositoryLink repo="noureddineFatimi.github.io" project="the portfolio" />
          </div>
        </article>

        <div className="grid gap-x-16 lg:grid-cols-2">
          <article className="grid grid-rows-[auto_1fr_auto] justify-items-start border-t py-9 sm:pt-12 lg:pb-0">
            <h3 className="text-2xl font-semibold tracking-tight">Java Job Scraper &amp; Analyzer</h3>
            <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-foreground">
              I built a Java desktop app for comparing job ads by city, experience and contract type.
              I stored listings in MySQL so users can filter them without scraping again.
              JFreeChart plots the distribution of jobs, and Weka estimates the education level a role requires.
            </p>
            <RepositoryLink repo="Job-Listing-Management-Application" project="the Java app" />
          </article>
          <article className="grid grid-rows-[auto_1fr_auto] justify-items-start border-t pt-9 sm:pt-12">
            <h3 className="text-2xl font-semibold tracking-tight">Sports Ball Detection &amp; Tracking</h3>
            <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-foreground">
              I used YOLO to locate the ball in football footage. To show how it moves across
              frames, I drew its path over the video so viewers can follow the trajectory
              alongside the action.
            </p>
            <RepositoryLink repo="Football-Tracker" project="the football tracker" />
          </article>
        </div>
      </div>
    </section>
  )
}
