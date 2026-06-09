'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { LogOut, ChevronDown } from 'lucide-react';

import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { AppSidebarProps } from '../../features/seller/seller.types';
import { useLogout } from '@/features/auth/hooks/use.logout';

function getHrefPath(href: string) {
  return href.split('?')[0];
}

export function AppSidebar({ menuItems, user, iconMap }: AppSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';
  const { handleLogout, isLoading } = useLogout();
  const isActive = (href: string, exact = false) => {
    const hrefPath = getHrefPath(href);
    const queryString = href.split('?')[1];
    const query = new URLSearchParams(queryString);
    const queryEntries = Array.from(query.entries());
    const currentEntries = Array.from(searchParams.entries());

    const hasMatchingQuery = queryEntries.every(([key, value]) => searchParams.get(key) === value);

    if (exact) {
      if (pathname !== hrefPath) return false;
      if (queryEntries.length !== currentEntries.length) return false;
      return hasMatchingQuery;
    }

    if (!pathname.startsWith(hrefPath)) return false;
    if (!queryString) return true;
    return hasMatchingQuery;
  };

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarContent className="flex-1 overflow-y-auto mt-4 md:mt-20">
        <div className="px-3 py-2">
          <TooltipProvider delayDuration={100}>
            <div className="space-y-1">
              {menuItems.map((item) => {
                const Icon = iconMap[item.icon];
                const isMenuItemActive = isActive(item.href, item.exact);

                if (item.submenu?.length) {
                  if (isCollapsed) {
                    return (
                      <Tooltip key={item.href}>
                        <TooltipTrigger asChild>
                          <Link href={item.href} className={`flex items-center justify-center rounded-lg p-2 transition-colors ${isMenuItemActive ? 'bg-[#7E102D] text-white' : 'hover:bg-accent'}`}>
                            <Icon className="h-4 w-4 shrink-0" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{item.title}</TooltipContent>
                      </Tooltip>
                    );
                  }

                  return (
                    <Collapsible key={item.href} defaultOpen={isMenuItemActive} className="space-y-1">
                      <CollapsibleTrigger asChild>
                        <button type="button" className={`flex w-full items-center justify-between rounded-lg p-2 text-left transition-colors ${isMenuItemActive ? 'bg-[#7E102D] text-white' : 'hover:bg-accent'}`}>
                          <div className="flex min-w-0 items-center gap-3">
                            <Icon className="h-4 w-4 shrink-0" />
                            <span className="truncate text-sm font-medium">{item.title}</span>

                            {item.badge && (
                              <Badge variant="destructive" className="h-5 px-1.5 text-xs">
                                {item.badge}
                              </Badge>
                            )}
                          </div>

                          <ChevronDown className="h-4 w-4 shrink-0" />
                        </button>
                      </CollapsibleTrigger>

                      <CollapsibleContent className="space-y-1 pl-6">
                        {item.submenu.map((subItem) => {
                          const SubIcon = iconMap[subItem.icon];
                          const isSubActive = isActive(subItem.href, subItem.exact);

                          return (
                            <Link key={subItem.href} href={subItem.href} className={`flex items-center justify-between rounded-lg p-2 text-sm transition-colors ${isSubActive ? 'bg-[#7E102D] text-white' : 'hover:bg-accent'}`}>
                              <div className="flex min-w-0 items-center gap-3">
                                <SubIcon className="h-3.5 w-3.5 shrink-0" />
                                <span className="truncate">{subItem.title}</span>
                              </div>

                              {subItem.badge && (
                                <Badge variant="secondary" className="h-5 px-1.5 text-xs">
                                  {subItem.badge}
                                </Badge>
                              )}
                            </Link>
                          );
                        })}
                      </CollapsibleContent>
                    </Collapsible>
                  );
                }

                return (
                  <Tooltip key={item.href}>
                    <TooltipTrigger asChild>
                      <Link href={item.href} className={`flex items-center rounded-lg p-2 transition-colors ${isCollapsed ? 'justify-center' : 'justify-between'} ${isMenuItemActive ? 'bg-[#7E102D] text-white' : 'hover:bg-accent'}`}>
                        <div className="flex min-w-0 items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0" />
                          {!isCollapsed && <span className="truncate text-sm font-medium">{item.title}</span>}
                        </div>

                        {!isCollapsed && item.badge && (
                          <Badge variant="destructive" className="h-5 px-1.5 text-xs">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    </TooltipTrigger>

                    {isCollapsed && <TooltipContent side="right">{item.title}</TooltipContent>}
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t p-3">
        {!isCollapsed ? (
          <div className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-accent">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatar || undefined} />
              <AvatarFallback>{user.fallback}</AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.roleLabel}</p>
            </div>

            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleLogout} disabled={isLoading}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex justify-center">
            <TooltipProvider delayDuration={100}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleLogout} disabled={isLoading}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">Logout</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
