import { faqs } from "@/lib/siteContent";

export default function FAQ() {
  return (
    <section className="py-12 sm:py-24">
      <div className="section-shell">
        <div className="max-w-3xl">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title mt-5">Quick answers before kick-off.</h2>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <article className="rounded-2xl border border-line bg-card/76 p-5" key={faq.question}>
              <h3 className="text-lg font-black text-cream">{faq.question}</h3>
              <p className="mt-3 font-bold leading-7 text-muted">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
