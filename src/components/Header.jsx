import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppBar, Button, Toolbar } from '@mui/material';
import GGLogo from './GGLogo';
import { NAV_ITEMS } from '../data/siteData';
import { useLetsTalk } from './LetsTalkModal';

export default function Header() {
  const location = useLocation();
  const { openLetsTalk } = useLetsTalk();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: scrolled
          ? 'rgba(255, 255, 255, 0.88)'
          : 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: scrolled
          ? '1px solid rgba(16, 24, 40, 0.07)'
          : '1px solid rgba(16, 24, 40, 0.04)',
        transition: 'background-color 220ms ease, border-color 220ms ease',
      }}
    >
      <Toolbar
        disableGutters
        className="mx-auto flex h-[75px] w-full items-center justify-between gap-2 px-4 sm:px-6 xl:gap-3 xl:px-4 2xl:px-8"
      >
        <Link to="/" className="shrink-0" aria-label="GG Global Home">
          <GGLogo size={38} variant="light" />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden min-w-0 flex-1 items-center justify-center gap-0 xl:flex min-[1360px]:gap-0.5 2xl:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`shrink-0 whitespace-nowrap rounded-full px-[7px] py-[11px] font-sans text-[13.5px] font-semibold transition-colors min-[1360px]:px-[10px] 2xl:px-[13.6px] ${active ? 'text-accent' : 'text-body hover:text-navy'
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="relative z-10 ml-auto shrink-0 xl:ml-2">
          <Button
            type="button"
            onClick={openLetsTalk}
            variant="contained"
            sx={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              fontSize: { xs: '13px', sm: '14px' },
              fontWeight: 700,
              px: { xs: '18px', sm: '24px' },
              py: { xs: '9px', sm: '11px' },
              borderRadius: '999px',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              '&:hover': {
                backgroundColor: '#1D4ED8',
              },
            }}
          >
            Let&apos;s Talk
          </Button>
        </div>
      </Toolbar>

      <nav
        aria-label="Primary navigation"
        className="gg-no-scrollbar flex w-full items-center gap-0.5 overflow-x-auto border-t border-navy/[0.06] px-4 py-1.5 sm:px-6 lg:justify-center lg:px-4 xl:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 font-sans text-[12.5px] font-semibold transition-colors lg:px-2 lg:text-[13px] ${active ? 'text-accent' : 'text-body hover:text-navy'
                }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </AppBar>
  );
}
