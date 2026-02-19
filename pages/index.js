import Link from "next/link";

export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: "2rem" }}>
      <h1>Next.js Take-Home Exercise</h1>
      <p>
        Visit <Link href="/contact-test">/contact-test</Link> to see the form.
      </p>
    </main>
  );
}
