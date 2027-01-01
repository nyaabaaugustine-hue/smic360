import Link from 'next/link';

export const metadata = { title: { absolute: 'Redirecting | SMIC360 Limited' }, robots: { index: false, follow: true }, alternates: { canonical: '/about/' } };

export default function AboutUsRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/about/" />
      <script dangerouslySetInnerHTML={{ __html: `window.location.replace('/about/')` }} />
      <main style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#070303', color: '#e2dccf', fontFamily: "'Inter', sans-serif", padding: '2rem' }}>
        <p>
          Moving you to <Link href="/about/" style={{ color: '#4ce0a7', textDecoration: 'underline' }}>About</Link>…
        </p>
      </main>
    </>
  );
}
