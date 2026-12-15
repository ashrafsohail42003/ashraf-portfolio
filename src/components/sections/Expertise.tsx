'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Chip } from '@/components/ui/Chip';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { expertise } from '@/content/expertise';
import type { Locale } from '@/lib/types';

export function Expertise() {
  const t = useTranslations('expertise');
  const locale = useLocale() as Locale;

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <SectionHeading
        id="expertise-heading"
        eyebrow={t('eyebrow')}
        top={t('heading')}
      />

      <Tabs defaultValue={expertise[0].id} className="mt-10">
        <TabsList>
          {expertise.map((group) => (
            <TabsTrigger key={group.id} value={group.id}>
              {group.label[locale]}
            </TabsTrigger>
          ))}
        </TabsList>

        {expertise.map((group) => (
          <TabsContent key={group.id} value={group.id}>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
