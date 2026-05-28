export default function Footer() {
  return (
    <footer className="border-t border-joey-peach bg-joey-cream">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="text-2xl font-black text-joey-coral">Joey.</p>
            <p className="mt-3 text-sm text-joey-muted">
              Paediatric virtual care, commissioned for NHS populations.
            </p>
            <div className="mt-4 flex gap-3">
              <span className="rounded-joey border border-joey-teal bg-white px-2 py-1 text-xs font-medium text-joey-teal">
                CQC Registered
              </span>
              <span className="rounded-joey border border-joey-teal bg-white px-2 py-1 text-xs font-medium text-joey-teal">
                DSPT Compliant
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-joey-black">Contact</h4>
            <p className="mt-3 text-sm text-joey-muted">
              General Inquiries:
              <br />
              <a
                href="mailto:info@askjoeynow.com"
                className="text-joey-coral hover:underline"
              >
                info@askjoeynow.com
              </a>
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-joey-black">Follow</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://www.linkedin.com"
                  className="text-joey-muted hover:text-joey-coral"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com"
                  className="text-joey-muted hover:text-joey-coral"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-joey-black">Legal</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="text-joey-muted hover:text-joey-coral">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-joey-muted hover:text-joey-coral">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-joey-muted hover:text-joey-coral">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-joey-peach pt-6 text-center text-xs text-joey-muted">
          © {new Date().getFullYear()} Joey. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
