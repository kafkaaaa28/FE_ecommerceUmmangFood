'use client';

import * as React from 'react';
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';

type AppDrawerProps = {
  direction?: 'top' | 'right' | 'bottom' | 'left';
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeLabel?: string;
};

export function AppDrawer({ direction, title, description, children, open, onOpenChange, closeLabel = 'Cancel' }: AppDrawerProps) {
  return (
    <Drawer direction={direction} open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        {(title || description) && (
          <DrawerHeader>
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
        )}

        <div className="px-4 pb-4">{children}</div>
      </DrawerContent>
    </Drawer>
  );
}
