export default function ContactCTA() {
  return (
    <section id="contact" className="bg-joey-coral">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-joey-cream md:text-4xl">
            Ready to Commission Paediatric Virtual Care?
          </h2>
          <p className="mt-4 text-lg text-joey-cream/90">
            Book a commissioning conversation with our team. We&apos;ll walk
            through your population data, define KPIs, and outline a pilot or
            full contract tailored to your ICB.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:info@askjoeynow.com?subject=NHS%20Commissioning%20Enquiry"
              className="inline-flex items-center justify-center rounded-joey border border-joey-gold-light bg-joey-cream px-8 py-4 text-base font-semibold text-joey-coral transition-colors hover:bg-joey-gold hover:text-joey-black"
            >
              Book a Conversation
            </a>
            <a
              href="mailto:info@askjoeynow.com?subject=Commissioning%20Pack%20Request"
              className="inline-flex items-center justify-center rounded-joey border-2 border-joey-cream/50 px-8 py-4 text-base font-semibold text-joey-cream transition-colors hover:border-joey-cream hover:bg-joey-cream/10"
            >
              Download Commissioning Pack
            </a>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { label: "Email", value: "info@askjoeynow.com" },
              { label: "Response time", value: "Within 1 business day" },
              { label: "Pilot launch", value: "From 8 weeks" },
            ].map((item) => (
              <div key={item.label} className="rounded-joey bg-joey-cream/10 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-joey-cream/70">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-joey-cream">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
