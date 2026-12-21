import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main">
      <section className="page-head">
        <div className="wrap">
          <h1>
            404 · <em>Page introuvable</em>
          </h1>
          <p lang="fr-CA">Cette page n’existe pas ou a été déplacée.</p>
          <p lang="en-CA">Page not found. This page does not exist or has moved.</p>
        </div>
      </section>
      <div className="wrap reading">
        <p>
          <Link className="text-link" href="/">
            Accueil
          </Link>{' '}
          ·{' '}
          <Link className="text-link" href="/en" lang="en-CA">
            Home
          </Link>
        </p>
      </div>
    </main>
  );
}
