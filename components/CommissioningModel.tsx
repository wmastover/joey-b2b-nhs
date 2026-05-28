export default function CommissioningModel() {
  const included = [
    "Unlimited paediatric clinical access for registered population",
    "Prescriptions delivered when clinically indicated",
    "Follow-up care until recovery for every case",
    "Quarterly population-level outcomes reporting",
    "Clinical governance and audit reports",
    "Dedicated account manager and commissioner liaison",
    "Pilot programme option (3-month cohort trial)",
    "Integration support with local referral pathways",
  ];

  return (
    <section id="commissioning" className="bg-joey-cream">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading">Commissioning Model</h2>
          <p className="section-subheading mx-auto">
            Simple per-head population pricing. No per-consultation billing, no
            hidden costs. One annual contract covering your entire registered
            paediatric population.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="card border-2 border-joey-coral">
            <p className="text-sm font-semibold uppercase tracking-wide text-joey-coral">
              Population Contract
            </p>
            <h3 className="mt-2 text-2xl font-bold text-joey-black">
              Per-Head Annual Pricing
            </h3>
            <p className="mt-4 text-joey-muted">
              Priced per registered child in your ICB footprint. Volume
              discounts available for full-population commissioning. Contact us
              for a bespoke quote based on your registered list size.
            </p>
            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 text-joey-coral">✓</span>
                  <span className="text-joey-black">{item}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-primary mt-8 w-full text-center">
              Book a Conversation
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <div className="card bg-joey-peach/50">
              <p className="text-sm font-semibold uppercase tracking-wide text-joey-coral">
                Pilot Programme
              </p>
              <h3 className="mt-2 text-xl font-bold text-joey-black">
                Validate Before You Commit
              </h3>
              <p className="mt-3 text-joey-muted">
                Run a 3-month pilot with a defined cohort - typically 500-2,000
                registered children. Measure demand deflection, patient
                satisfaction, and GP impact before scaling to full population.
              </p>
              <a href="#contact" className="btn-secondary mt-6">
                Book a Conversation
              </a>
            </div>

            <div className="card">
              <p className="text-sm font-semibold uppercase tracking-wide text-joey-teal">
                Procurement
              </p>
              <h3 className="mt-2 text-xl font-bold text-joey-black">
                NHS-Ready Procurement
              </h3>
              <p className="mt-3 text-joey-muted">
                Joey can be procured via existing frameworks or direct
                award. We provide full DPIA, clinical safety case, and
                information governance documentation as standard.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-joey-muted">
                <li>• NHS Data Security & Protection Toolkit compliant</li>
                <li>• DCB0129 Clinical Safety Officer appointed</li>
                <li>• Full DPIA and IG documentation provided</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
