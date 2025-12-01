import { RefreshCw, BarChart3, Mail, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TransactionSummary } from '@/lib/api';

interface HeaderProps {
  stats: TransactionSummary | null;
  emailStats: any;
  onRefresh: () => void;
  loading: boolean;
}

export default function Header({ stats, emailStats, onRefresh, loading }: HeaderProps) {
  const emailTotals = emailStats ? {
    sent: Object.values(emailStats).reduce((total: number, category: any) => total + (category.sent || 0), 0),
    failed: Object.values(emailStats).reduce((total: number, category: any) => total + (category.failed || 0), 0),
    total: Object.values(emailStats).reduce((total: number, category: any) => total + (category.total || 0), 0)
  } : { sent: 0, failed: 0, total: 0 };

  return (
    <header className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-b">
      <div className="w-full px-3 xs:px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col gap-3 sm:gap-4">
          {/* Title Section */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg">
                <BarChart3 className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground leading-tight">
                  Transaction Dashboard
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 hidden xs:block">
                  Manage and monitor transaction data
                </p>
              </div>
            </div>
            
            <Button
              onClick={onRefresh}
              disabled={loading}
              size="sm"
              className="gap-1.5 sm:gap-2 shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden xs:inline">Refresh</span>
            </Button>
          </div>
          
          {/* Stats Section */}
          <div className="flex overflow-x-auto scrollbar-thin gap-2 sm:gap-3 pb-2">
            {/* Transaction Stats */}
            {stats && (
              <div className="flex items-center gap-2 sm:gap-3 px-3 py-2 bg-card rounded-lg border shadow-sm shrink-0">
                <div className="text-center min-w-[60px] sm:min-w-[70px]">
                  <p className="text-base sm:text-lg md:text-xl font-bold text-foreground">{stats.totalTransactions}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Transactions</p>
                </div>
                <div className="text-center min-w-[60px] sm:min-w-[70px] border-l pl-2 sm:pl-3">
                  <p className="text-base sm:text-lg md:text-xl font-bold text-destructive">{stats.totalDuplicates}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Duplicates</p>
                </div>
                
                {Object.entries(stats.categoryCounts || {}).map(([category, count]) => (
                  <div key={category} className="text-center border-l pl-2 sm:pl-3 min-w-[50px] sm:min-w-[60px]">
                    <p className="text-sm sm:text-base md:text-lg font-semibold text-foreground">{count}</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground truncate">
                      {category.replace('ApiAvengers', 'API')}
                    </p>
                  </div>
                ))}
              </div>
            )}
            
            {/* Email Stats */}
            {emailStats && (
              <div className="flex items-center gap-2 sm:gap-3 px-3 py-2 bg-card rounded-lg border shadow-sm shrink-0">
                <div className="text-center min-w-[60px] sm:min-w-[70px]">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary" />
                  </div>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-foreground">{emailTotals.total}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Total Emails</p>
                </div>
                <div className="text-center min-w-[60px] sm:min-w-[70px] border-l pl-2 sm:pl-3">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <CheckCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-green-600" />
                  </div>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-green-600">{emailTotals.sent}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Sent</p>
                </div>
                <div className="text-center min-w-[60px] sm:min-w-[70px] border-l pl-2 sm:pl-3">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <XCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-destructive" />
                  </div>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-destructive">{emailTotals.failed}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Failed</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}