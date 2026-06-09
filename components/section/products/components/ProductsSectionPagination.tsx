'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getVisiblePages } from '../products-section.helpers';

type ProductsSectionPaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function ProductsSectionPagination({ currentPage, totalPages, onPageChange }: ProductsSectionPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <Button variant="outline" size="icon" onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <div className="flex items-center gap-1">
        {getVisiblePages(currentPage, totalPages).map((pageNumber) => (
          <Button key={pageNumber} variant={currentPage === pageNumber ? 'default' : 'outline'} size="icon" className="h-9 w-9" onClick={() => onPageChange(pageNumber)}>
            {pageNumber}
          </Button>
        ))}
      </div>

      <Button variant="outline" size="icon" onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
