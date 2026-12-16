import { AssistantDiagram } from '@/components/assistant-diagram'

export function Hero() {
  return (
    <section id="about" aria-labelledby="name" className="portfolio-intro bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-8 sm:gap-12 sm:px-6 sm:py-14 lg:grid-cols-[7fr_5fr] lg:px-8 lg:py-24">
        <div className="min-w-0">
          <div className="flex items-center gap-3 sm:gap-6">
            <img
              src="/photo.jpg"
              alt=""
              width="112"
              height="112"
              className="size-[clamp(3.75rem,20vw,5rem)] shrink-0 rounded-full object-cover sm:size-24 xl:size-28"
            />
            <h1 id="name" className="min-w-0 text-[clamp(2.25rem,11.4vw,3rem)] leading-[1.02] font-bold tracking-[-0.05em] sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.5rem]">
              Noureddine <span className="inline-block max-w-full">El Fatimi</span>
            </h1>
          </div>
          <p className="mt-5 text-lg font-semibold text-primary sm:text-xl lg:mt-7 xl:text-2xl">
            Software Engineer — <span className="inline-block max-w-full">Full-stack &amp; Applied AI</span>
          </p>
          <p className="mt-4 max-w-[49ch] text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg lg:mt-5">
            I build business applications, interactive dashboards and AI assistants that help people work with complex data and make better decisions.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem] font-semibold sm:gap-x-8 sm:text-base lg:mt-8">
            <a href="#projects" className="inline-flex min-h-12 items-center rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:underline hover:underline-offset-4 sm:px-6">
              View selected work
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center underline decoration-primary underline-offset-[0.35em] hover:decoration-2">
              Get in touch
            </a>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 text-sm font-medium text-muted-foreground sm:mt-5 sm:text-[0.9375rem] *:inline-flex *:min-h-11 *:min-w-11 *:items-center *:underline-offset-4 [&_a:hover]:underline">
            <a href="https://github.com/noureddineFatimi" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/noureddine-el-fatimi/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:noureddineelfatimi03@gmail.com">Email</a>
          </div>
        </div>
        <AssistantDiagram />
      </div>
    </section>
  )
}
