export default function TheProblem() {
  const stats = [
    {
      value: "1 in 4",
      label: "GP appointments are for children under 16",
      source: "NHS Digital, 2024",
    },
    {
      value: "40%",
      label: "of A&E paediatric attendances are non-urgent",
      source: "Royal College of Paediatrics, 2023",
    },
    {
      value: "3 weeks",
      label: "average wait for a routine GP paediatric appointment",
      source: "Healthwatch England, 2024",
    },
    {
      value: "62%",
      label: "of parents report difficulty accessing timely care",
      source: "Joey patient survey, 2024",
    },
  ];

  const painPoints = [
    {
      title: "GP Capacity Under Pressure",
      description:
        "Paediatric appointments consume disproportionate GP time relative to population size, leaving less capacity for complex adult and chronic care.",
    },
    {
      title: "Preventable A&E Attendance",
      description:
        "Parents unable to access timely GP advice default to A&E for minor illness - driving up costs and crowding out genuine emergencies.",
    },
    {
      title: "Health Inequalities in Access",
      description:
        "Working families, single parents, and those in deprived areas face the greatest barriers to getting timely paediatric advice.",
    },
    {
      title: "Fragmented Continuity of Care",
      description:
        "Rotating locum GPs mean families rarely see the same clinician twice, undermining trust and clinical continuity.",
    },
  ];

  return (
    <section id="problem" className="bg-white">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading">The Challenge for ICBs</h2>
          <p className="section-subheading mx-auto">
            Paediatric demand is growing faster than primary care capacity. The
            result is pressure on GPs, unnecessary A&E attendances, and families
            left without timely support.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="card text-center">
              <p className="text-3xl font-black text-joey-coral">{stat.value}</p>
              <p className="mt-2 text-sm font-semibold text-joey-black">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-joey-muted">{stat.source}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {painPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-joey border border-joey-peach bg-joey-cream p-6"
            >
              <h3 className="text-lg font-semibold text-joey-black">
                {point.title}
              </h3>
              <p className="mt-2 text-joey-muted">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
