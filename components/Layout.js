import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Layout({ children }) {
  const { pathname } = useRouter();

  return (
    <>
      <header>
        <div className="header-inner">
          <Link href="/" className="logo">
            <img src="/avatar.png" alt="HJ" className="avatar" />
            <span>Chem<span>WithHJ</span></span>
          </Link>
          <nav>
            <Link href="/" className={pathname === '/' ? 'active' : ''}>Home</Link>
            <Link href="/?cat=chemistry" className="">Chemistry</Link>
            <Link href="/?cat=strategy" className="">Strategy</Link>
            <Link href="/?cat=motivation" className="">Motivation</Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <p>© {new Date().getFullYear()} <span>ChemWithHJ</span> — Chemistry, Strategy & Motivation.</p>
      </footer>
    </>
  );
}
