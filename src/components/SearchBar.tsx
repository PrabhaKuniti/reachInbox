import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, X } from "lucide-react";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { EmailCategory } from "@/types/email";

interface SearchBarProps {
  onSearch: (query: string) => void;
  onFilterChange: (filters: {
    account?: string;
    folder?: string;
    category?: EmailCategory;
  }) => void;
  accounts: string[];
  folders: string[];
}

export function SearchBar({ onSearch, onFilterChange, accounts, folders }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<{
    account?: string;
    folder?: string;
    category?: EmailCategory;
  }>({});

  const categories: EmailCategory[] = [
    'Interested',
    'Meeting Booked',
    'Not Interested',
    'Spam',
    'Out of Office'
  ];

  const handleSearch = () => {
    onSearch(query);
  };

  const handleFilterSelect = (type: 'account' | 'folder' | 'category', value: string) => {
    const newFilters = { ...filters, [type]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilter = (type: 'account' | 'folder' | 'category') => {
    const newFilters = { ...filters };
    delete newFilters[type];
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const activeFilterCount = Object.keys(filters).length;

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search emails by subject, body, sender..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="pl-9"
          />
        </div>
        <Button onClick={handleSearch}>Search</Button>
        
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="relative">
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {activeFilterCount > 0 && (
                <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="end">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2 text-sm">Account</h4>
                <div className="flex flex-wrap gap-2">
                  {accounts.map((account) => (
                    <Badge
                      key={account}
                      variant={filters.account === account ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => handleFilterSelect('account', account)}
                    >
                      {account}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-sm">Folder</h4>
                <div className="flex flex-wrap gap-2">
                  {folders.map((folder) => (
                    <Badge
                      key={folder}
                      variant={filters.folder === folder ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => handleFilterSelect('folder', folder)}
                    >
                      {folder}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2 text-sm">AI Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Badge
                      key={category}
                      variant={filters.category === category ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => handleFilterSelect('category', category)}
                    >
                      {category}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {activeFilterCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filters.account && (
            <Badge variant="secondary" className="gap-1">
              Account: {filters.account}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => clearFilter('account')}
              />
            </Badge>
          )}
          {filters.folder && (
            <Badge variant="secondary" className="gap-1">
              Folder: {filters.folder}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => clearFilter('folder')}
              />
            </Badge>
          )}
          {filters.category && (
            <Badge variant="secondary" className="gap-1">
              Category: {filters.category}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => clearFilter('category')}
              />
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
