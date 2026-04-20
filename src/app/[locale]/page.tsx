import Image from 'next/image';
import { cookies } from 'next/headers';
import { useTranslations } from 'next-intl';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Header } from '@/components/layout/header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { IconX } from '@tabler/icons-react';
import {
  Infobar,
  InfobarContent,
  InfobarGroup,
  InfobarGroupContent,
  InfobarGroupLabel,
  InfobarHeader,
  InfobarSeparator,
  InfobarTrigger
} from '@/components/ui/infobar';
import { InfobarProviderWithCookie } from '@/components/layout/infobar-provider';
import { ScrollArea } from '@/components/ui/scroll-area';

export default async function Home() {
  const cookieStore = await cookies();
  const raw = cookieStore.get('sidebar_state')?.value;
  const defaultOpen = raw !== 'false';
  const infobarRaw = cookieStore.get('infobar_state')?.value;
  const infobarDefaultOpen = infobarRaw !== 'false';

  return (
    <InfobarProviderWithCookie defaultOpen={infobarDefaultOpen}>
      <SidebarProvider defaultOpen={defaultOpen} className='h-screen min-h-0 overflow-hidden'>
        <AppSidebar />
        <div className='bg-background text-foreground flex min-w-0 flex-1 flex-col overflow-hidden'>
          <Header />
          <main className='flex flex-1 flex-col items-center justify-center gap-8 p-8'>
            <Image
              className='dark:invert'
              src='/next.svg'
              alt='Next.js logo'
              width={0}
              height={0}
              style={{ width: '180px', height: 'auto' }}
              priority
            />
            <HomeText />
          </main>
        </div>
      </SidebarProvider>
      <Infobar side='right' collapsible='offcanvas'>
        <InfobarHeader className='h-14 justify-center border-b p-0'>
          <div className='flex h-full items-center justify-between px-3'>
            <span className='text-sidebar-foreground text-sm font-semibold'>Info</span>
            <InfobarTrigger>
              <IconX className='size-4' />
            </InfobarTrigger>
          </div>
        </InfobarHeader>
        <InfobarContent className='overflow-hidden'>
          <ScrollArea className='h-full'>
            <InfobarGroup>
              <InfobarGroupLabel>Getting Started</InfobarGroupLabel>
              <InfobarGroupContent>
                <p className='text-muted-foreground break-words px-2 text-xs leading-relaxed'>
                  Edit{' '}
                  <code className='bg-muted rounded px-1 py-0.5 font-mono break-all'>
                    src/app/[locale]/page.tsx
                  </code>{' '}
                  to get started. Pages can set contextual content here using the{' '}
                  <code className='bg-muted rounded px-1 py-0.5 font-mono'>useInfobar</code> hook.
                </p>
              </InfobarGroupContent>
            </InfobarGroup>
            <InfobarSeparator />
            <InfobarGroup>
              <InfobarGroupLabel>Keyboard Shortcut</InfobarGroupLabel>
              <InfobarGroupContent>
                <p className='text-muted-foreground px-2 text-xs'>
                  Press{' '}
                  <kbd className='bg-muted rounded border px-1.5 py-0.5 font-mono text-xs'>
                    Ctrl+I
                  </kbd>{' '}
                  /{' '}
                  <kbd className='bg-muted rounded border px-1.5 py-0.5 font-mono text-xs'>⌘I</kbd>{' '}
                  to toggle.
                </p>
              </InfobarGroupContent>
            </InfobarGroup>
          </ScrollArea>
        </InfobarContent>
      </Infobar>
    </InfobarProviderWithCookie>
  );
}

function HomeText() {
  const t = useTranslations('home');
  return (
    <p className='text-muted-foreground text-sm'>
      {t('title')}{' '}
      <code className='bg-muted rounded px-1 py-0.5 font-mono text-xs'>{t('file')}</code>
    </p>
  );
}
