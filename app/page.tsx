// app/page.tsx
// Server component: do not add "use client", or the metadata export will fail.
import type { Metadata } from "next";
import PaycheckCalculator from "./components/paycheckCalc";
import PaycheckGuide from "./components/article";

const URL = "https://www.uspaycheck.com/";
const TITLE = "Paycheck Tax Calculator 2026: Hourly & Salary Take-Home Pay";
const DESCRIPTION =
  "Free 2026 paycheck tax calculator. Estimate federal, state, Social Security and Medicare taxes and your take-home pay, hourly or salary.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "US Paycheck Tax Calculator",
  url: URL,
  description: DESCRIPTION,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

const faqs: Array<[string, string]> = [
  [
    "What taxes come out of my paycheck?",
    "Usually federal income tax, Social Security (6.2% of wages up to $184,500 in 2026) and Medicare (1.45%, plus 0.9% on wages over $200,000). Depending on where you work, state income tax, state payroll taxes and local taxes may also apply.",
  ],
  [
    "What are the 2026 federal tax rates?",
    "They are 10%, 12%, 22%, 24%, 32%, 35% and 37%. Each rate applies only to the taxable income inside its bracket.",
  ],
  [
    "What is the 2026 standard deduction?",
    "$16,100 for single filers, $32,200 for married couples filing jointly and $24,150 for heads of household.",
  ],
  [
    "Why is my real paycheck different from this estimate?",
    "Your employer uses your Form W-4 and IRS withholding tables, and may take benefit or other deductions you did not enter.",
  ],
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="max-w-5xl mx-auto px-4 pt-8 pb-2">
        <h1 className="text-3xl sm:text-4xl font-bold">Paycheck Tax Calculator 2026</h1>
        <p className="mt-3 max-w-2xl">
          Calculate the tax on your paycheck and see your take-home pay. Enter an
          hourly rate or annual salary, then choose your state and filing status.
        </p>
      </header>

      <PaycheckCalculator />

      <section className="max-w-3xl mx-auto px-4 py-10 space-y-4">
        <h2 className="text-2xl font-bold">How to calculate the tax on your paycheck</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Start with gross pay for the pay period.</li>
          <li>Subtract pre-tax deductions. A traditional 401(k) lowers income tax but not Social Security or Medicare.</li>
          <li>Work out federal income tax from your annual taxable income and filing status.</li>
          <li>Take out Social Security and Medicare.</li>
          <li>Subtract any state, local and post-tax deductions. What remains is your take-home pay.</li>
        </ol>

        <h2 className="text-2xl font-bold pt-6">Example: $60,000 salary in Texas</h2>
        <p>
          For a single filer in 2026 with no other deductions, federal income tax
          is about $5,020 and Social Security plus Medicare is $4,590. That leaves
          about $50,390 a year, or $1,938.08 every two weeks. Texas has no state
          tax on wages.
        </p>

        <h2 className="text-2xl font-bold pt-6">Paycheck tax questions</h2>
        {faqs.map(([q, a]) => (
          <div key={q}>
            <h3 className="font-semibold">{q}</h3>
            <p className="mt-1">{a}</p>
          </div>
        ))}

        <p className="pt-4">
          Need something else? Try the{" "}
          <a className="underline" href="/income-tax-calculator">income tax calculator</a>{" "}
          or the{" "}
          <a className="underline" href="/Salary-Calculator">salary calculator</a>.
        </p>
      </section>

      <PaycheckGuide />
    </>
  );
}