import { useState, FormEvent } from 'react';
import { Search, Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SearchFilters } from '@/lib/api';

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  onClear: () => void;
}

export default function SearchBar({ onSearch, onClear }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});

  const handleSimpleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch({ transactionId: searchTerm.trim() });
    }
  };

  const handleAdvancedSearch = (e: FormEvent) => {
    e.preventDefault();
    const activeFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value && value.trim())
    ) as SearchFilters;
    
    if (Object.keys(activeFilters).length > 0) {
      onSearch(activeFilters);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    setFilters({});
    setAdvancedOpen(false);
    onClear();
  };

  const hasActiveFilters = searchTerm.trim() || Object.values(filters).some(val => val && val.trim());

  return (
    <div className="bg-card border-b shadow-sm">
      <div className="w-full px-2 xs:px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-6">
        {/* Simple Search */}
        <form onSubmit={handleSimpleSearch} className="mb-3 sm:mb-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col xs:flex-row gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
                <Input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 h-10 text-sm sm:text-base"
                  placeholder="Search by transaction id..."
                />
              </div>
              
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button
                type="submit"
                disabled={!searchTerm.trim()}
                className="flex-1 xs:flex-none text-xs sm:text-sm h-9"
                size="sm"
              >
                Search
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setAdvancedOpen(!advancedOpen)}
                className="flex-1 xs:flex-none gap-1.5 text-xs sm:text-sm h-9"
                size="sm"
              >
                <Filter className="h-3.5 w-3.5" />
                Advanced
                {advancedOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </Button>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearSearch}
                  className="flex-1 xs:flex-none gap-1.5 text-xs sm:text-sm h-9"
                  size="sm"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </Button>
              )}
            </div>
          </div>
        </form>

        {/* Advanced Search */}
        {advancedOpen && (
          <form onSubmit={handleAdvancedSearch} className="bg-muted/30 p-3 sm:p-4 md:p-6 rounded-lg border animate-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              {[
                { id: 'transactionId', label: 'Transaction ID', type: 'text' },
                { id: 'teamName', label: 'Team Name', type: 'text' },
                { id: 'teamLead', label: 'Team Lead', type: 'text' },
                { id: 'email', label: 'Email', type: 'email' },
                { id: 'phone', label: 'Phone', type: 'text' },
                { id: 'institution', label: 'Institution', type: 'text' },
                { id: 'paymentMethod', label: 'Payment Method', type: 'text' },
              ].map((field) => (
                <div key={field.id} className="space-y-1.5">
                  <Label htmlFor={field.id} className="text-xs sm:text-sm">
                    {field.label}
                  </Label>
                  <Input
                    id={field.id}
                    type={field.type}
                    value={filters[field.id as keyof SearchFilters] || ''}
                    onChange={(e) => setFilters(prev => ({ ...prev, [field.id]: e.target.value }))}
                    className="h-9 text-xs sm:text-sm"
                    placeholder={`Enter ${field.label.toLowerCase()}`}
                  />
                </div>
              ))}
              
              <div className="space-y-1.5">
                <Label htmlFor="category" className="text-xs sm:text-sm">Category</Label>
                <Select 
                  value={filters.category} 
                  onValueChange={(value) => setFilters(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger id="category" className="h-9 text-xs sm:text-sm">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IOTrix" className="text-xs sm:text-sm">IOTrix</SelectItem>
                    <SelectItem value="ApiAvengers" className="text-xs sm:text-sm">ApiAvengers</SelectItem>
                    <SelectItem value="StealthFlags" className="text-xs sm:text-sm">StealthFlags</SelectItem>
                    <SelectItem value="AIFication" className="text-xs sm:text-sm">AIFication</SelectItem>
                    <SelectItem value="all" className="text-xs sm:text-sm">All Categories</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="mt-4 sm:mt-6 flex justify-end">
              <Button
                type="submit"
                disabled={!Object.values(filters).some(val => val && val.trim())}
                className="text-xs sm:text-sm h-9"
                size="sm"
              >
                Apply Filters
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}