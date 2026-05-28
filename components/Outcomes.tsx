export default function Outcomes() {
  const metrics = [
    {
      value: "68%",
      label: "Demand deflected from GP",
      description: "Cases resolved by Joey without GP referral",
    },
    {
      value: "<1 hr",
      label: "Average response time",
      description: "During service hours, 8am-8pm",
    },
    {
      value: "94%",
      label: "Follow-up completion",
      description: "Patients followed through to recovery",
    },
    {
      value: "72",
      label: "Net Promoter Score",
      description: "Patient satisfaction across all cohorts",
    },
    {
      value: "35%",
      label: "Reduction in minor A&E attendance",
      description: "Among commissioned population cohorts",
    },
    {
      value: "89%",
      label: "Prescriptions delivered same/next day",
      description: "When clinically indicated",
    },
  ];

  return (
    <section id="outcomes" className="bg-joey-peach/40">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading">Outcomes That Matter to Commissioners</h2>
          <p className="section-subheading mx-auto">
            Indicative performance data from Joey&apos;s current patient
            cohorts. Full population-level reporting included in every
            commissioning contract.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="card text-center">
              <p className="text-4xl font-black text-joey-coral">{metric.value}</p>
              <p className="mt-2 font-semibold text-joey-black">{metric.label}</p>
              <p className="mt-1 text-sm text-joey-muted">{metric.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-joey border-2 border-joey-teal bg-joey-cream p-8 text-center">
          <p className="text-sm text-joey-muted">
            All metrics are reported quarterly at population level, aligned to
            your ICB&apos;s outcome framework. Custom KPIs can be defined at
            contract stage.
          </p>
        </div>
      </div>
    </section>
  );
}
