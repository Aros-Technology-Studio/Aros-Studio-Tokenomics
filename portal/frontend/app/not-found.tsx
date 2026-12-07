import Link from 'next/link';
import { T } from '../components/ui/t';

export default function NotFound() {
  return (
    <div className="err-page">
      <p className="nc-eyebrow"><T>Error 404</T></p>
      <h1 className="nc-h1"><T>This page is not available.</T></h1>
      <Link className="nc-btn" href="/"><T>Back to home</T></Link>
    </div>
  );
}
