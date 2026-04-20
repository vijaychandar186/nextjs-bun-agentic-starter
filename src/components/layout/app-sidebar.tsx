'use client';

import { IconHome } from '@tabler/icons-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SchemeSelector } from '@/components/appearance/scheme-selector';
import { ThemeToggle } from '@/components/appearance/theme-toggle';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from '@/components/ui/sidebar';

const navItems = [{ title: 'Home', url: '/', icon: IconHome }];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible='icon' className='border-r'>
      <SidebarHeader className='h-14 border-b p-0'>
        <div className='flex h-full items-center px-4 group-data-[collapsible=icon]:hidden'>
          <span className='font-semibold'>My App</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className='flex-1'>
          <SidebarGroup>
            <SidebarGroupLabel className='group-data-[collapsible=icon]:hidden'>
              Navigation
            </SidebarGroupLabel>
            <SidebarMenu>
              {navItems.map(({ title, url, icon: Icon }) => (
                <SidebarMenuItem key={title}>
                  <SidebarMenuButton asChild isActive={pathname === url} tooltip={title}>
                    <Link href={url}>
                      <Icon className='h-4 w-4 shrink-0' />
                      <span>{title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className='border-t p-3'>
        <div className='flex items-center justify-between group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:gap-1'>
          <SchemeSelector />
          <ThemeToggle />
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
