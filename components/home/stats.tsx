const stats = [
  {
    figure: '42.6%',
    title: 'Ottawa County Substance Impact',
    body: 'Among underserved Ottawa County residents, 42.6% report that substance use or addiction has negatively impacted their lives or the lives of someone they know (2023 CHNA).',
    className: 'bg-primary text-primary-foreground lg:col-span-4',
  },
  {
    figure: '2\u00d7',
    title: 'Mental Health Crisis',
    body: 'Ottawa County residents reporting poor mental health has doubled since 2014. Mental health is now a top priority need identified in the 2024 Healthy Ottawa Plan.',
    className: 'bg-secondary text-secondary-foreground lg:col-span-2',
  },
  {
    figure: '36.4%',
    title: 'Healthcare Access Gap',
    body: '36.4% of non-white Ottawa County residents lack a personal healthcare provider, compared to 8.1% of white residents, highlighting critical disparities in access to care.',
    className: 'bg-sky text-secondary-foreground lg:col-span-2',
  },
  {
    figure: '32.5%',
    title: 'Health Perception',
    body: 'While 14.8% of Ottawa County adults report fair or poor health, this rises to 32.5% among underserved adults, showing the need for targeted community support.',
    className: 'bg-leaf text-secondary-foreground lg:col-span-2',
  },
  {
    figure: '1 in 5',
    title: 'Housing Instability',
    body: "1 in 5 Ottawa County underserved adults didn't pay full rent or mortgage last year. Housing instability is directly linked to poor health outcomes and recovery challenges.",
    className: 'bg-accent text-accent-foreground lg:col-span-2',
  },
]

export function Stats() {
  return (
    <section className="px-4 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-accent">By the numbers</p>
        <h2 className="font-heading display-tight text-4xl font-extrabold md:text-7xl">Did you know?</h2>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {stats.map((stat) => (
            <article
              key={stat.title}
              className={`reveal card-lift flex min-h-72 flex-col justify-between rounded-[2rem] p-7 md:p-8 ${stat.className}`}
            >
              <p className="font-heading display-tight text-6xl font-extrabold md:text-7xl">{stat.figure}</p>
              <div className="mt-8">
                <h3 className="font-heading text-xl font-bold">{stat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-90 text-pretty">{stat.body}</p>
              </div>
            </article>
          ))}

          <article className="reveal card-lift flex flex-col justify-between gap-8 rounded-[2rem] bg-deep p-7 text-primary-foreground md:col-span-2 md:flex-row md:items-end md:p-10 lg:col-span-6">
            <p className="font-heading display-tight text-7xl font-extrabold text-secondary md:text-9xl">
              24<span className="ml-3 text-3xl md:text-4xl">years</span>
            </p>
            <div className="max-w-xl">
              <h3 className="font-heading text-xl font-bold">Recovery Fest Community Impact</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80 text-pretty md:text-base">
                For 24 years, Recovery Fest has connected Ottawa County residents with free resources, support, and
                hope&mdash;addressing the critical needs identified in our community health assessments.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
