export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-joey-cream">
      <div className="section-container">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 inline-block rounded-joey bg-joey-peach px-4 py-1.5 text-sm font-semibold text-joey-coral">
            For NHS Trusts & Integrated Care Boards
          </p>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-joey-coral md:text-5xl lg:text-6xl">
            Paediatric Virtual Care.
            <br />
            Commissioned for Your Population.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-joey-muted md:text-xl">
            Deflect non-urgent paediatric demand from GP and A&E. Give every
            family in your registered population access to NHS-trained
            clinicians via WhatsApp - no app install, no waiting lists.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#contact" className="btn-primary px-8 py-4 text-base">
              Book a Conversation
            </a>
            <a href="#commissioning" className="btn-secondary px-8 py-4 text-base">
              View Commissioning Model
            </a>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: "📉",
                title: "Demand Deflection",
                desc: "Reduce GP appointments and minor A&E attendances",
              },
              {
                icon: "⚡",
                title: "Rapid Access",
                desc: "Typical response within one hour, 8am-8pm, 7 days",
              },
              {
                icon: "📊",
                title: "Outcomes Reporting",
                desc: "Population-level data for your ICB dashboard",
              },
            ].map((item) => (
              <div key={item.title} className="card text-left">
                <span className="text-2xl">{item.icon}</span>
                <h3 className="mt-3 font-semibold text-joey-black">{item.title}</h3>
                <p className="mt-1 text-sm text-joey-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
