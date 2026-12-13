import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | WattSizer",
  alternates: { canonical: "/privacy" },
  description: "What WattSizer collects (very little), the cookieless analytics it uses, and how Amazon affiliate links work.",
};

const H2 = "text-lg font-bold text-white";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Privacy</span>
      <h1 className="mt-1 text-3xl sm:text-4xl font-black text-white">Privacy Policy</h1>
      <p className="mt-3 text-sm text-slate-400">Last updated December 12, 2026.</p>

      <section className="mt-8 space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
        <div>
          <h2 className={H2}>What we collect</h2>
          <p className="mt-2">
            WattSizer has no accounts, forms or newsletter, and we do not ask for your name or email.
            The appliances you enter in the calculator stay in your browser and are not stored on our
            servers.
          </p>
        </div>

        <div>
          <h2 className={H2}>Analytics</h2>
          <p className="mt-2">
            We use Vercel Web Analytics to count page views. It does not use cookies and does not track
            you across other websites. It records anonymous details such as the page visited, the
            referring site, country, and device and browser type.
          </p>
        </div>

        <div>
          <h2 className={H2}>Amazon affiliate links</h2>
          <p className="mt-2">
            WattSizer is a participant in the Amazon Services LLC Associates Program, an affiliate
            advertising program designed to provide a means for sites to earn advertising fees by
            advertising and linking to Amazon.com. As an Amazon Associate we earn from qualifying
            purchases.
          </p>
          <p className="mt-2">
            When you click a link to Amazon, Amazon may set cookies in your browser so the purchase can
            be credited to this site. Those cookies are governed by{" "}
            <a
              className="text-amber-400 hover:underline"
              href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ"
              rel="nofollow noopener"
            >
              Amazon&apos;s privacy notice
            </a>
            . We do not see who you are or what you buy; Amazon reports only order totals to us.
          </p>
        </div>

        <div>
          <h2 className={H2}>Hosting</h2>
          <p className="mt-2">
            The site is hosted on Vercel, whose servers keep standard request logs (such as IP address
            and time) for security and reliability.
          </p>
        </div>

        <div>
          <h2 className={H2}>Children</h2>
          <p className="mt-2">
            WattSizer is not directed at children under 13 and does not knowingly collect their data.
          </p>
        </div>

        <div>
          <h2 className={H2}>Changes and contact</h2>
          <p className="mt-2">
            If this policy changes, the date above will change with it. For questions, open an issue on
            the site&apos;s public repository at github.com/4n7h0ny/wattsizer.
          </p>
        </div>
      </section>
    </div>
  );
}
