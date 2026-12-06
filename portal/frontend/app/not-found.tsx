import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="err-page">
      <p className="nc-eyebrow">Error 404</p>
      <h1 className="nc-h1">This page is not available.</h1>
      <Link className="nc-btn" href="/">Back to home</Link>
    </div>
  );
}
