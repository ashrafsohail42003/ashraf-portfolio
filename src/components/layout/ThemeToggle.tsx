'use client';

import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Two buttons, each shown by the active theme class, so the control is
 * correct on the server render and never flashes the wrong icon.
 */
export function ThemeToggle() {
  const t = useTranslations('theme');
  const { setTheme } = useTheme();

  return (
    <>
      <Button
        type="button"
        variant="icon"
        size="icon"
        aria-label={t('light')}
        onClick={() => setTheme('light')}
        className="hidden dark:inline-flex"
      >
        <Sun className="size-4" aria-hidden="true" />
      </Button>
      <Button
        type="button"
        variant="icon"
        size="icon"
        aria-label={t('dark')}
        onClick={() => setTheme('dark')}
        className="inline-flex dark:hidden"
      >
        <Moon className="size-4" aria-hidden="true" />
      </Button>
    </>
  );
}
