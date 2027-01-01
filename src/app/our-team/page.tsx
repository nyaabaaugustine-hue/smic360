import Link from 'next/link';

export const metadata = { title: { absolute: 'Redirecting | SMIC360 Limited' }, robots: { index: false, follow: true }, alternates: { canonical: '/about/' } };

export default function OurTeamRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/about/#team" />
      <script dangerouslySetInnerHTML={{ __html: `window.location.replace('/about/#team')` }} />
      <main style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#070303', color: '#e2dccf', fontFamily: "'Inter', sans-serif", padding: '2rem' }}>
        <p>
          Moving you to <Link href="/about/#team" style={{ color: '#4ce0a7', textDecoration: 'underline' }}>Our Team</Link>…
        </p>
      </main>
    </>
  );
}
