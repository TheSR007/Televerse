import { useState } from 'react';
import { Toaster } from 'sonner';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import CategoryTabs from '@/components/CategoryTabs';
import TransactionTable from '@/components/TransactionTable';
import { useTransactions, useEmail } from '@/hooks/useTransactions';
import { SearchFilters } from '@/lib/api';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function Dashboard() {
  const [activeCategory, setActiveCategory] = useState('IOTrix');
  const { data, loading, error, stats, emailStats, refreshData, refetch, searchTransactions } = useTransactions();
  const { sendEmail } = useEmail();

  const handleSearch = (filters: SearchFilters) => {
    searchTransactions(filters);
  };

  const handleClearSearch = () => {
    refetch();
  };

  const currentTransactions = data[activeCategory] || [];

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      
      <Header 
        stats={stats} 
        emailStats={emailStats} // Pass email stats
        onRefresh={refreshData} 
        loading={loading} 
      />
      
      <SearchBar 
        onSearch={handleSearch}
        onClear={handleClearSearch}
      />
      
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        data={data}
        stats={stats}
      />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="flex flex-col justify-center items-center py-8 sm:py-12 md:py-16 space-y-3 sm:space-y-4">
            <Loader2 className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 animate-spin text-primary" />
            <p className="text-sm sm:text-base text-muted-foreground text-center px-2">
              Loading transactions...
            </p>
          </div>
        ) : error ? (
          <div className="px-2">
            <Alert variant="destructive" className="w-full">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle className="text-sm sm:text-base">Error loading data</AlertTitle>
              <AlertDescription className="text-xs sm:text-sm">{error}</AlertDescription>
            </Alert>
          </div>
        ) : (
          <TransactionTable
            transactions={currentTransactions}
            category={activeCategory}
            onSendEmail={sendEmail}
            emailStats={emailStats} // Pass email stats to table
          />
        )}
      </main>
    </div>
  );
}