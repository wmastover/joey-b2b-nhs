export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Commission Joey for Your Population",
      description:
        "Agree a per-head annual contract covering your registered paediatric population. We work with your commissioning team to define scope, KPIs, and reporting requirements.",
      icon: "📋",
    },
    {
      number: "2",
      title: "Integrate with Your Pathways",
      description:
        "We align with your existing referral pathways, escalation routes, and local formularies. Integration is lightweight - no EPR connection required to launch.",
      icon: "🔗",
    },
    {
      number: "3",
      title: "Families Access Care via WhatsApp",
      description:
        "Registered families message Joey when they need help. NHS-trained paediatric clinicians respond with diagnosis, prescriptions, and care plans - no app install required.",
      icon: "💬",
    },
    {
      number: "4",
      title: "Measure and Report Outcomes",
      description:
        "Receive quarterly population-level reports on demand deflection, response times, clinical outcomes, and patient satisfaction - ready for your ICB board.",
      icon: "📊",
    },
  ];

  return (
    <section id="how-it-works" className="bg-joey-peach/40">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading">How It Works</h2>
          <p className="section-subheading mx-auto">
            From commissioning conversation to live population service in as
            little as 8 weeks
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="card relative">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-joey bg-joey-coral text-sm font-bold text-joey-cream">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-joey-black">
                <span className="mr-2">{step.icon}</span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-joey-muted">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-joey bg-joey-coral p-8 text-center text-joey-cream md:p-12">
          <h3 className="text-2xl font-bold">
            Pilot programmes available
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-joey-cream/90">
            Start with a 3-month pilot covering a defined cohort - validate
            outcomes before committing to a full population contract.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center justify-center rounded-joey border border-joey-gold-light bg-joey-cream px-8 py-3 text-sm font-semibold text-joey-coral transition-colors hover:bg-joey-gold hover:text-joey-black"
          >
            Book a Conversation
          </a>
        </div>
      </div>
    </section>
  );
}
