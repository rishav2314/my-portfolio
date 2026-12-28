"use client";

const EMAIL = "rishav292514@gmail.com";

export default function Contact() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      window.dispatchEvent(new CustomEvent("portfolio:toast", { detail: "Email copied!" }));
    } catch {
      window.dispatchEvent(new CustomEvent("portfolio:toast", { detail: "Could not copy email. Please copy it manually." }));
    }
  };

  const contacts = [
    { title: "LinkedIn", detail: "rishav-sinha-2469741b6", href: "https://www.linkedin.com/in/rishav-sinha-2469741b6/", icon: "in" },
    { title: "GitHub", detail: "github.com/rishav2314", href: "https://github.com/rishav2314/", icon: "⌘" },
    { title: "Resume PDF", detail: "Rishav Sinha · Resume", href: "/Resume.pdf", icon: "▤" },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-16 pt-12 sm:px-8">
      <div className="reveal reactive-card rounded-3xl p-7 sm:p-10 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-accent-dynamic">05 / Get In Touch</span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Need reliable infrastructure or automated delivery?</h2>
            <p className="max-w-xl text-muted-dynamic">Open to DevOps, Platform Engineering, and SRE conversations. Reach out directly by email or LinkedIn.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={`mailto:${EMAIL}`} className="magnetic inline-flex items-center gap-2 rounded-full bg-accent-dynamic px-5 py-3 text-sm font-semibold"><span aria-hidden="true">✉</span>Email Rishav</a>
              <button type="button" onClick={copyEmail} className="magnetic inline-flex items-center gap-2 rounded-full border border-subtle-dynamic px-5 py-3 font-mono text-sm hover:border-[var(--accent)]"><span className="text-accent-dynamic" aria-hidden="true">▢</span>Copy Email</button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {contacts.map((contact) => (
              <a key={contact.title} href={contact.href} target={contact.href.startsWith("http") || contact.href.endsWith(".pdf") ? "_blank" : undefined} rel={contact.href.startsWith("http") || contact.href.endsWith(".pdf") ? "noopener noreferrer" : undefined} className="group flex items-center justify-between rounded-2xl border border-subtle-dynamic p-4 transition-colors hover:border-[var(--accent)] sm:last:col-span-2 lg:last:col-span-1">
                <div className="flex items-center gap-3">
                  <span className="w-5 text-center font-mono text-sm text-accent-dynamic" aria-hidden="true">{contact.icon}</span>
                  <span><span className="block text-sm font-semibold">{contact.title}</span><span className="font-mono text-xs text-muted-dynamic">{contact.detail}</span></span>
                </div>
                <span className="text-muted-dynamic transition-colors group-hover:text-accent-dynamic" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
