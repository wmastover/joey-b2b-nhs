export default function ClinicalGovernance() {
  const governancePoints = [
    {
      title: "CQC-Registered Provider",
      description:
        "Joey operates as a registered healthcare provider with full CQC oversight, giving commissioners confidence in clinical standards and safety.",
      icon: "✅",
    },
    {
      title: "Prescribing Capability",
      description:
        "Our clinicians hold independent prescribing rights. Prescriptions are issued digitally and delivered to the patient's door via our pharmacy partners.",
      icon: "💊",
    },
    {
      title: "Clinical Escalation Pathways",
      description:
        "Clear protocols for escalation to face-to-face care, A&E, or specialist referral. We never hold cases that require in-person assessment.",
      icon: "🚨",
    },
    {
      title: "NHS-Trained Clinicians",
      description:
        "Every clinician is NHS-trained with paediatric specialty experience. The same team builds continuity with families over time.",
      icon: "🧑‍⚕️",
    },
    {
      title: "Data Protection & IG",
      description:
        "Full compliance with NHS Data Security and Protection Toolkit requirements. All patient data handled under UK GDPR and Caldicott principles.",
      icon: "🔒",
    },
    {
      title: "Clinical Audit & QA",
      description:
        "Regular clinical audits, peer review, and outcome tracking. Commissioners receive governance reports as part of the standard contract.",
      icon: "📋",
    },
  ];

  return (
    <section id="governance" className="bg-joey-cream">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-heading">
              Clinical Governance You Can Commission With Confidence
            </h2>
            <p className="section-subheading">
              Built for Medical Directors and Chief Nurses who need assurance
              that virtual paediatric care meets the same standards as
              face-to-face services.
            </p>
            <blockquote className="mt-8 border-l-4 border-joey-coral pl-6">
              <p className="text-lg italic text-joey-muted">
                &ldquo;Joey gives us a clinically governed route to manage
                non-urgent paediatric demand without adding pressure to our
                already stretched GP estate.&rdquo;
              </p>
              <footer className="mt-3 text-sm font-semibold text-joey-black">
                - Placeholder: Medical Director, NHS Trust
              </footer>
            </blockquote>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {governancePoints.map((point) => (
              <div key={point.title} className="card">
                <span className="text-2xl">{point.icon}</span>
                <h3 className="mt-3 font-semibold text-joey-black">
                  {point.title}
                </h3>
                <p className="mt-1 text-sm text-joey-muted">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
