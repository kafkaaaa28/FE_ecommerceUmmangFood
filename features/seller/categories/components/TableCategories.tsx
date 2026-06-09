'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Hash, Tag, Link2, Calendar, Clock, Settings, MoreVertical, Edit2, Trash2, FolderTree, Plus } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { formatDateID } from '@/lib/utils/format';
import { ResponseCategory } from '../categories.types';
import { Button } from '@/components/ui/button';

type Props = {
  categories: ResponseCategory[];
  hasSearchTerm: boolean;
  onCreateCategory: () => void;
  onEditCategory: (category: ResponseCategory) => void;
  onDeleteCategory: (category: ResponseCategory) => void;
};

export const TableCategories = ({ categories, hasSearchTerm, onCreateCategory, onEditCategory, onDeleteCategory }: Props) => {
  return (
    <>
      {categories.length === 0 ? (
        <div className="text-center py-12">
          <FolderTree className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4">{hasSearchTerm ? 'Tidak ada kategori yang sesuai' : 'Mulai dengan menambahkan kategori pertama'}</p>

          {!hasSearchTerm && (
            <Button onClick={onCreateCategory}>
              <Plus className="h-4 w-4 mr-2" />
              Tambah Kategori
            </Button>
          )}
        </div>
      ) : (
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
              {categories.map((category, index) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{index + 1}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Tag className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{category.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <code className="text-xs bg-muted px-2 py-1 rounded">{category.slug}</code>
                  </TableCell>
                  <TableCell className="text-sm">{formatDateID(category.createdAt)}</TableCell>
                  <TableCell className="text-sm">{formatDateID(category.updatedAt)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => {
                            onEditCategory(category);
                          }}
                        >
                          <Edit2 className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => {
                            onDeleteCategory(category);
                          }}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Hapus
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
};
