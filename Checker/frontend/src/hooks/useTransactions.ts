import { useState, useEffect, useCallback } from 'react';
import { transactionAPI, Transaction, TransactionSummary, SearchFilters, EmailData, BulkEmailData } from '@/lib/api';
import { toast } from 'sonner';

interface UseTransactionsReturn {
  data: Record<string, Transaction[]>;
  loading: boolean;
  error: string | null;
  stats: TransactionSummary | null;
  emailStats: any;
  refreshData: () => void;
  searchTransactions: (filters: SearchFilters) => Promise<void>;
  refetch: (refresh?: boolean) => Promise<void>;
}

export const useTransactions = (): UseTransactionsReturn => {
  const [data, setData] = useState<Record<string, Transaction[]>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<TransactionSummary | null>(null);
  const [emailStats, setEmailStats] = useState<any>(null);

  const fetchEmailStats = useCallback(async () => {
    try {
      const response = await transactionAPI.getEmailStats();
      if (response.data.success) {
        setEmailStats(response.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch email stats:', err);
    }
  }, []);

  const fetchData = useCallback(async (refresh: boolean = false) => {
    try {
      setLoading(true);
      setError(null);
      
      const [dataResponse, emailStatsResponse] = await Promise.all([
        transactionAPI.getAllData(refresh),
        transactionAPI.getEmailStats()
      ]);
      
      if (dataResponse.data.success) {
        if (dataResponse.data.data) {
          setData(dataResponse.data.data);
        }
        
        if (dataResponse.data.summary) {
          setStats({
            totalTransactions: dataResponse.data.summary.totalTransactions || 0,
            totalDuplicates: dataResponse.data.summary.totalDuplicates || 0,
            categoryCounts: dataResponse.data.summary.categoryCounts || {}
          });
        }
        
        if (refresh) {
          toast.success('Data refreshed successfully!');
        }
      } else {
        throw new Error(dataResponse.data.error || 'Failed to fetch data');
      }

      if (emailStatsResponse.data.success) {
        setEmailStats(emailStatsResponse.data.data);
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'Unknown error occurred';
      setError(errorMessage);
      toast.error(`Failed to load data: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshData = () => fetchData(true);

  const searchTransactions = async (filters: SearchFilters) => {
    try {
      setLoading(true);
      const response = await transactionAPI.searchTransactions(filters);
      
      if (response.data.success && response.data.data) {
        const searchResults = (response.data.data as Transaction[]).reduce((acc: Record<string, Transaction[]>, transaction: Transaction) => {
          if (!acc[transaction.category]) {
            acc[transaction.category] = [];
          }
          acc[transaction.category].push(transaction);
          return acc;
        }, {});
        
        setData(searchResults);
        toast.success(`Found ${response.data.count || 0} transactions`);
      } else {
        throw new Error(response.data.error || 'Search failed');
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'Search failed';
      toast.error(`Search failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    stats,
    emailStats,
    refreshData,
    searchTransactions,
    refetch: fetchData,
  };
};

interface UseEmailReturn {
  sendEmail: (emailData: EmailData) => Promise<void>;
  sendBulkEmails: (emailsData: BulkEmailData) => Promise<void>;
  sending: boolean;
}

export const useEmail = (): UseEmailReturn => {
  const [sending, setSending] = useState<boolean>(false);

  const sendEmail = async (emailData: EmailData) => {
    try {
      setSending(true);
      const response = await transactionAPI.sendEmail(emailData);
      
      if (response.data.success) {
        toast.success('Email sent successfully!');
      } else {
        throw new Error(response.data.error || 'Failed to send email');
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'Failed to send email';
      toast.error(`Failed to send email: ${errorMessage}`);
      throw err;
    } finally {
      setSending(false);
    }
  };

  const sendBulkEmails = async (emailsData: BulkEmailData) => {
    try {
      setSending(true);
      const response = await transactionAPI.sendBulkEmails(emailsData);
      
      if (response.data.success) {
        const sentCount = response.data.sent || 0;
        const failedCount = response.data.failed || 0;
        
        if (failedCount > 0) {
          toast.success(`Sent ${sentCount} emails, ${failedCount} failed`);
        } else {
          toast.success(`Sent ${sentCount} emails successfully!`);
        }
      } else {
        throw new Error(response.data.error || 'Failed to send bulk emails');
      }
    } catch (err: any) {
      const errorMessage = err.response?.data?.error || err.message || 'Failed to send bulk emails';
      toast.error(`Failed to send bulk emails: ${errorMessage}`);
      throw err;
    } finally {
      setSending(false);
    }
  };

  return {
    sendEmail,
    sendBulkEmails,
    sending,
  };
};