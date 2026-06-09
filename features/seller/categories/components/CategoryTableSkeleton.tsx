import { Calendar, Clock, Hash, Link2, Settings, Tag } from 'lucide-react';
import { TableSkeleton } from '@/components/common/Skeleton';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export const CategoryTableSkeleton = () => {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <div className="flex items-center gap-1">
                <Hash className="h-4 w-4" />
                <span>No</span>
              </div>
            </TableHead>

            <TableHead>
              <div className="flex items-center gap-1">
                <Tag className="h-4 w-4" />
                <span>Nama Kategori</span>
              </div>
            </TableHead>

            <TableHead>
              <div className="flex items-center gap-1">
                <Link2 className="h-4 w-4" />
                <span>Slug</span>
              </div>
            </TableHead>

            <TableHead>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Dibuat</span>
              </div>
            </TableHead>

            <TableHead>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Diperbarui</span>
              </div>
            </TableHead>

            <TableHead className="text-right">
              <div className="flex items-center justify-end gap-1">
                <Settings className="h-4 w-4" />
                <span>Aksi</span>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <TableSkeleton rows={4} widths={['w-8', 'w-29', 'w-30', 'w-38', 'w-32', 'w-8']} />
        </TableBody>
      </Table>
    </div>
  );
};
