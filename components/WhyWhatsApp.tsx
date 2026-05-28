export default function WhyWhatsApp() {
  const advantages = [
    {
      title: "No App Install Required",
      description:
        "Families use WhatsApp - already on 98% of UK smartphones. Zero digital exclusion from requiring a new app download or account creation.",
      stat: "98%",
      statLabel: "UK smartphone penetration",
    },
    {
      title: "Meets Patients Where They Are",
      description:
        "Parents can send photos of rashes, voice notes of coughs, and messages from anywhere - bathtime, school run, or late at night.",
      stat: "8am-8pm",
      statLabel: "7 days a week coverage",
    },
    {
      title: "Low Barrier to Adoption",
      description:
        "No training required for families. If they can message a friend, they can access clinical care. Critical for reaching underserved populations.",
      stat: "<5 min",
      statLabel: "to first clinical contact",
    },
    {
      title: "Rich Clinical Context",
      description:
        "Photos, videos, and voice notes give clinicians far more diagnostic information than a 10-minute phone triage call.",
      stat: "3x",
      statLabel: "more diagnostic context vs phone",
    },
  ];

  return (
    <section className="bg-white">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading text-joey-coral">
            Why WhatsApp, Not Another App
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-joey-muted">
            Digital health programmes fail when they require behaviour change.
            WhatsApp removes the adoption barrier entirely - critical for
            equitable access across your population.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {advantages.map((item) => (
            <div
              key={item.title}
              className="rounded-joey border-2 border-joey-teal bg-joey-cream p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-joey-black">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-joey-muted">
                    {item.description}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-2xl font-black text-joey-coral">
                    {item.stat}
                  </p>
                  <p className="text-xs text-joey-teal">{item.statLabel}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-joey-muted">
            WhatsApp Business API · End-to-end encrypted · No patient data stored
            on device
          </p>
        </div>
      </div>
    </section>
  );
}
