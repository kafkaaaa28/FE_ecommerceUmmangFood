import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SEARCH_PLACEHOLDER } from './navbar.constants';

export const NavbarSearchField = () => {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
      <Input type="search" placeholder={SEARCH_PLACEHOLDER} className="w-full rounded-full border-gray-200 bg-gray-50 py-2 pl-10 pr-4 focus:border-primary dark:border-gray-700 dark:bg-gray-800" />
    </div>
  );
};
