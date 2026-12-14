'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { LogoMark } from '@/components/ui/LogoMark';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';
import { ScrollProgress } from './ScrollProgress';
import { cn } from '@/lib/utils';

type NavKey =
  | 'about'
  | 'journey'
  | 'projects'
  | 'teaching'
  | 'research'
  | 'certificates'
  | 'notes'
  | 'contact';

const SECTION_LINKS: { key: NavKey; href: string }[] = [
  { key: 'about', href: '/#about' },
  { key: 'journey', href: '/#journey' },
  { key: 'projects', href: '/#projects' },
  { key: 'teaching', href: '/#teaching' },
  { key: 'research', href: '/#research' },
  { key: 'certificates', href: '/#certificates' },
  { key: 'notes', href: '/notes' },
  { key: 'contact', href: '/#contact' },
];

export function Navbar({
  showNotes,
  localeName,
}: {
  showNotes: boolean;
  localeName: string;
}) {
  const t = useTranslations('nav');
  const tc = useTranslations('common');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = SECTION_LINKS.filter(
    (link) => showNotes || link.key !== 'notes',
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-colors duration-200',
        scrolled
          ? 'border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <div className="content-width flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-[10px]"
          aria-label={t('home')}
        >
          <LogoMark className="size-8" />
          <span className="hidden text-sm font-semibold sm:inline">
            {localeName}
          </span>
        </Link>

        <nav
          aria-label={t('primaryLabel')}
          className="hidden items-center gap-1 lg:flex"
        >
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="rounded-[10px] px-2.5 py-2 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LocaleSwitch className="hidden sm:inline-flex" />
          <ThemeToggle />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/#contact">{t('cta')}</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="icon"
                size="icon"
                className="lg:hidden"
                aria-label={tc('openMenu')}
              >
                <Menu className="size-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent closeLabel={tc('closeMenu')}>
              <SheetTitle className="flex items-center gap-2 text-base font-semibold">
                <LogoMark className="size-7" />
                {tc('menu')}
              </SheetTitle>
              <nav
                aria-label={t('primaryLabel')}
                className="mt-6 flex flex-col gap-1"
              >
                {links.map((link) => (
                  <SheetClose asChild key={link.key}>
                    <Link
                      href={link.href}
                      className="rounded-[10px] px-3 py-2.5 text-base text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                    >
                      {t(link.key)}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-4">
                <SheetClose asChild>
                  <Button asChild>
                    <Link href="/#contact">{t('cta')}</Link>
                  </Button>
                </SheetClose>
                <LocaleSwitch className="self-start sm:hidden" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}

