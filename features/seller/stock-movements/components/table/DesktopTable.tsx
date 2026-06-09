import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { flexRender } from '@tanstack/react-table';
import { StockMovementTableRow } from './Colums';
import { Table as ReactTable } from '@tanstack/react-table';
type DesktopTableProps = {
  table: ReactTable<StockMovementTableRow>;
};
const DesktopTable = ({ table }: DesktopTableProps) => {
  return (
    <div className="hidden min-w-0 md:block">
      <div className="overflow-hidden rounded-xl border shadow-sm">
        <Table className="min-w-[900px]">
          <TableHeader className="sticky top-0 z-10 bg-background">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-muted/50 hover:bg-muted/50">
                {headerGroup.headers.map((header) => {
                  const headerClassName =
                    header.id === 'createdAt'
                      ? 'w-[180px]'
                      : header.id === 'product'
                        ? 'min-w-[200px]'
                        : header.id === 'type'
                          ? 'w-[140px]'
                          : header.id === 'qty'
                            ? 'w-[100px] text-right'
                            : header.id === 'actor'
                              ? 'min-w-[180px]'
                              : header.id === 'reference'
                                ? 'min-w-[250px]'
                                : header.id === 'actions'
                                  ? 'w-[50px]'
                                  : undefined;

                  return (
                    <TableHead key={header.id} className={headerClassName}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.map((row, index) => {
              const isEven = index % 2 === 0;

              return (
                <TableRow key={row.id} className={`transition-colors hover:bg-muted/30 ${isEven ? 'bg-white dark:bg-gray-950' : 'bg-gray-50/50 dark:bg-gray-900/50'}`}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={cell.column.id === 'qty' ? 'text-right align-top' : 'align-top'}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DesktopTable;
