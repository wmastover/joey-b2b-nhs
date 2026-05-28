import Image from "next/image";

export default function WhoWeAre() {
  const team = [
    {
      name: "Dr. Abhinav Bhansali",
      role: "Co-founder & Clinical Lead",
      credentials: "GP with Paediatric Specialty · 8+ years NHS experience",
      bio: "NHS-trained GP with specialist paediatric training. Leads clinical governance and ensures every care pathway meets the standards commissioners expect.",
      photo: "/team/abhinav-bhansali.png",
    },
    {
      name: "Sasha Nagarajah",
      role: "Co-founder",
      credentials: "Former Head of Product, Pave · ZINC Founder",
      bio: "Co-founded Joey to give parents direct access to child health specialists on WhatsApp. Former Head of Product at Pave and product leader at Tide. ZINC impact VC founder, building consumer health products at scale.",
      photo: "/team/sasha-nagarajah.png",
    },
  ];

  const conditions = [
    "Allergies",
    "Vaccines",
    "Reflux",
    "Development",
    "Constipation",
    "Ear Ache",
    "Sleep",
    "Nutrition",
    "Weaning",
    "Breastfeeding",
    "Diaper Rash",
    "Dry Skin",
    "Bed Wetting",
    "Potty Training",
    "Big Tonsils",
  ];

  return (
    <section id="team" className="bg-white">
      <div className="section-container">
        <div className="text-center">
          <h2 className="section-heading">Who We Are</h2>
          <p className="section-subheading mx-auto">
            NHS-trained clinicians and operators who understand both paediatric
            care and the realities of NHS commissioning.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {team.map((member) => (
            <div key={member.name} className="card flex gap-6">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-2 ring-joey-peach">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                  sizes="96px"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-joey-black">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-joey-coral">{member.role}</p>
                <p className="mt-1 text-xs text-joey-muted">{member.credentials}</p>
                <p className="mt-3 text-sm text-joey-muted">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="text-center text-xl font-semibold text-joey-black">
            Clinical Scope - What We Help With
          </h3>
          <p className="mt-2 text-center text-sm text-joey-muted">
            All non-urgent, non-mental health paediatric concerns
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {conditions.map((condition) => (
              <span
                key={condition}
                className="rounded-joey border-2 border-joey-teal bg-joey-cream px-4 py-2 text-sm font-semibold text-joey-black"
              >
                {condition}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
