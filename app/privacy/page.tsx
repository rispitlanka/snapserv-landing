import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy — SnapServe",
  description: "How Rispit handles SnapServe demo requests and personal information in SnapServe Waiter.",
};

export default function Privacy() {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-20">
      <a href="/" className="text-sm font-medium text-brand hover:underline">← Back to SnapServe</a>
      <h1 className="mt-6 text-4xl font-bold tracking-tight">Privacy policy</h1>
      <h2 className="mt-8 text-xl font-semibold">SnapServe Waiter</h2>
      <p className="mt-3 leading-relaxed text-muted">
        Read the <a className="text-brand underline" href="/waiter-privacy.html">SnapServe Waiter privacy policy</a>{" "}
        for details about staff accounts, guest information, orders and deletion requests.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Website demo requests</h2>
      <p className="mt-3 leading-relaxed text-muted">
        The demo form opens your email app. If you send the message, Rispit receives your name,
        email address, mobile number and preferred call time. We use these details to arrange
        your demo and answer your questions. We keep the correspondence as long as needed
        to handle your request and meet any legal obligations.
      </p>
      <p className="mt-4 leading-relaxed text-muted">
        To ask a privacy question or request access, a correction or deletion, email{" "}
        <a href="mailto:info@rispit.com" className="text-brand underline">info@rispit.com</a>.
      </p>
    </main>
  );
}
