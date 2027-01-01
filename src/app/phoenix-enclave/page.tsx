import Link from 'next/link';

export const metadata = { title: { absolute: 'Redirecting | SMIC360 Limited' }, robots: { index: false, follow: true }, alternates: { canonical: '/the-phoenix-enclave/' } };

export default function PhoenixRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/the-phoenix-enclave/" />
      <script dangerouslySetInnerHTML={{ __html: `window.location.replace('/the-phoenix-enclave/')` }} />
      <main style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#070303', color: '#e2dccf', fontFamily: "'Inter', sans-serif", padding: '2rem' }}>
        <p>
          Moving you to <Link href="/the-phoenix-enclave/" style={{ color: '#4ce0a7', textDecoration: 'underline' }}>The Phoenix Enclave</Link>…
        </p>
      </main>
    </>
  );
}
