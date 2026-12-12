import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="inner">
      <div className="wrap">
        <h1>404</h1>
        <p>Page introuvable / Page not found</p>
        <Link href="/fr">Accueil</Link> · <Link href="/">Home</Link>
      </div>
    </main>
  );
}
