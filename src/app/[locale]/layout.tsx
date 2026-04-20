import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { cookies } from 'next/headers';
import { ThemeProvider } from 'next-themes';

import { ActiveSchemeProvider } from '@/components/appearance/active-scheme';
import { LocaleHtml } from '@/components/layout/locale-html';
import { DEFAULT_SCHEME } from '@/components/appearance/scheme.config';

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const cookieStore = await cookies();
  const activeScheme = cookieStore.get('active_scheme')?.value;

  return (
    <LocaleHtml locale={locale} activeScheme={activeScheme ?? DEFAULT_SCHEME}>
      <ThemeProvider attribute='class' defaultTheme='system' enableSystem disableTransitionOnChange>
        <ActiveSchemeProvider initialScheme={activeScheme}>
          <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
        </ActiveSchemeProvider>
      </ThemeProvider>
    </LocaleHtml>
  );
}
