import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTheme } from 'next-themes';
import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiMenu,
  FiMoon,
  FiSun,
  FiX,
} from 'react-icons/fi';

import { editorialSerif, jakartaSans } from '@/common/styles/fonts';

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blogs', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/dashboard', label: 'Activity' },
];

const Layout = ({ children }: { children: ReactNode }) => {
  const { pathname, asPath } = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [asPath]);
  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);

  return (
    <div
      className={`portfolio ${jakartaSans.variable} ${editorialSerif.variable}`}
      id='top'
    >
      <a className='skip-link' href='#main'>
        Skip to content
      </a>
      <header className='masthead'>
        <div className='site-width masthead-inner'>
          <Link href='/' aria-label='Swanand Wagh, home' className='wordmark'>
            <span className='monogram' aria-hidden>
              sw.
            </span>
            <span>Swanand Wagh</span>
          </Link>
          <nav
            id='navigation'
            aria-label='Main navigation'
            className={open ? 'main-nav is-open' : 'main-nav'}
          >
            {navigation.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  (href === '/' ? pathname === '/' : pathname.startsWith(href))
                    ? 'page'
                    : undefined
                }
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              className='mobile-contact'
              href='/contact'
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </nav>
          <div className='masthead-actions'>
            <button
              className='theme-switch'
              type='button'
              aria-label='Toggle color theme'
              onClick={() =>
                setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
              }
            >
              <FiMoon className='moon-icon' />
              <FiSun className='sun-icon' />
            </button>
            <Link href='/contact' className='contact-link'>
              Get in touch <FiArrowUpRight aria-hidden />
            </Link>
            <button
              className='menu-button'
              type='button'
              ref={menuButton}
              aria-label={open ? 'Close navigation' : 'Open navigation'}
              aria-expanded={open}
              aria-controls='navigation'
              onClick={() => setOpen(!open)}
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>
      <main id='main' tabIndex={-1}>
        {children}
      </main>
      <footer className='site-width site-footer'>
        <Link className='footer-name' href='/'>
          Swanand Wagh<span>.</span>
        </Link>
        <div className='footer-links'>
          <a
            href='https://github.com/Swanand-Wagh'
            target='_blank'
            rel='noreferrer'
          >
            GitHub <FiArrowUpRight />
          </a>
          <a
            href='https://www.linkedin.com/in/swanandwagh1208/'
            target='_blank'
            rel='noreferrer'
          >
            LinkedIn <FiArrowUpRight />
          </a>
          <Link href='/contact'>Contact</Link>
        </div>
        <a className='top-link' href='#top'>
          Back to top <FiArrowUp />
        </a>
      </footer>
    </div>
  );
};
export default Layout;
