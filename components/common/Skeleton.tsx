import { TableRow, TableCell } from '../ui/table';
import { Skeleton } from '../ui/skeleton';
type TableSkeletonProps = {
  rows?: number;
  widths?: string[];
};

export function TableSkeleton({ rows = 5, widths = ['w-8', 'w-32', 'w-24', 'w-24', 'w-24', 'w-8'] }: TableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <TableRow key={rowIndex}>
          {widths.map((width, colIndex) => (
            <TableCell key={colIndex} className={colIndex === widths.length - 1 ? 'text-right' : ''}>
              <Skeleton className={`h-4 ${width} ${colIndex === widths.length - 1 ? 'ml-auto h-8' : ''}`} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
