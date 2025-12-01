import { useState, useEffect } from 'react';
import { Mail, AlertTriangle, Phone, MapPin, CreditCard, User, Building, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Transaction, EmailData, transactionAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import EmailModal from './EmailModal';

interface TransactionTableProps {
  transactions: Transaction[];
  category: string;
  onSendEmail: (emailData: EmailData) => Promise<void>;
  emailStats?: any;
}

const getCategoryStyles = (category: string) => {
  const styles = {
    IOTrix: {
      bg: 'bg-iotrix-100',
      text: 'text-iotrix-700',
      border: 'border-iotrix-500'
    },
    ApiAvengers: {
      bg: 'bg-apiavengers-100',
      text: 'text-apiavengers-700',
      border: 'border-apiavengers-500'
    },
    StealthFlags: {
      bg: 'bg-stealthflags-100',
      text: 'text-stealthflags-700',
      border: 'border-stealthflags-500'
    },
    AIFication: {
      bg: 'bg-aifciation-100',
      text: 'text-aifciation-700',
      border: 'border-aifciation-500'
    }
  };
  
  return styles[category as keyof typeof styles] || {
    bg: 'bg-gray-100',
    text: 'text-gray-700',
    border: 'border-gray-500'
  };
};

const getEmailStatus = (transaction: Transaction, emailHistory: any[]) => {
  const emailRecord = emailHistory.find(record => 
    record.transactionId === transaction.transactionId && 
    record.category === transaction.category
  );
  
  return emailRecord ? emailRecord.status : 'not_sent';
};

// Mobile Card Component
const TransactionCard = ({ 
  transaction, 
  onSendEmail,
  emailStatus,
  isDuplicate
}: { 
  transaction: Transaction; 
  onSendEmail: (transaction: Transaction) => void;
  emailStatus: string;
  isDuplicate: boolean;
}) => {
  const styles = getCategoryStyles(transaction.category);
  const isEmailDisabled = isDuplicate || emailStatus === 'sent';
  
  const getEmailStatusBadge = () => {
    switch (emailStatus) {
      case 'sent':
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1 text-xs">
            <CheckCircle className="h-3 w-3" />
            Sent
          </Badge>
        );
      case 'failed':
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 gap-1 text-xs">
            <XCircle className="h-3 w-3" />
            Failed
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 gap-1 text-xs">
            <Clock className="h-3 w-3" />
            Not Sent
          </Badge>
        );
    }
  };
  
  return (
    <div className={`
      bg-card border rounded-lg p-4 mb-3 shadow-sm transition-all hover:shadow-md
      ${isDuplicate ? 'border-destructive/30 bg-destructive/5' : 'border-border'}
    `}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className={`h-10 w-10 flex items-center justify-center rounded-full ${styles.bg} flex-shrink-0`}>
            <span className={`text-sm font-semibold ${styles.text}`}>
              {transaction.category === 'AIFication' ? "AF" : transaction.category.charAt(0)}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-foreground truncate leading-5">
              {transaction.teamName || 'Unnamed Team'}
            </h3>
            <div className="flex items-center gap-1 mt-1">
              <User className="h-3 w-3 text-muted-foreground flex-shrink-0" />
              <p className="text-xs text-muted-foreground truncate">
                {transaction.teamLead || 'No Team Lead'}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1 flex-shrink-0 ml-2">
          {isDuplicate && (
            <Badge variant="destructive" className="text-xs gap-1">
              <AlertTriangle className="h-3 w-3" />
              Duplicate
            </Badge>
          )}
          {getEmailStatusBadge()}
          <Badge 
            variant="secondary" 
            className={`text-xs ${styles.bg} ${styles.text} border-0`}
          >
            {transaction.category}
          </Badge>
        </div>
      </div>

      {/* Details Grid */}
      <div className="space-y-2 text-sm mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <Mail className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
          <span className="text-foreground truncate text-xs">{transaction.email || 'No email'}</span>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <Phone className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
          <span className="text-foreground text-xs">{transaction.phone || 'No phone'}</span>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <Building className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
          <span className="text-muted-foreground truncate text-xs">
            {transaction.institution || 'No institution'}
          </span>
        </div>
        <div className="flex items-center gap-2 min-w-0">
          <CreditCard className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
          <div className="min-w-0">
            <span className="font-mono text-xs text-foreground truncate block">
              {transaction.transactionId}
            </span>
            <span className="text-xs text-muted-foreground">
              {transaction.paymentMethod} • {transaction.paymentNumber}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button
          onClick={() => onSendEmail(transaction)}
          size="sm"
          className="flex-1 gap-2 text-xs h-9"
          disabled={isEmailDisabled}
        >
          <Mail className="h-3.5 w-3.5" />
          {isEmailDisabled ? (isDuplicate ? 'Duplicate' : 'Sent') : 'Send Email'}
        </Button>
      </div>
    </div>
  );
};

export default function TransactionTable({ 
  transactions, 
  category, 
  onSendEmail,
  emailStats
}: TransactionTableProps) {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [emailHistory, setEmailHistory] = useState<any[]>([]);
  const [loadingEmailHistory, setLoadingEmailHistory] = useState(false);

  useEffect(() => {
    const fetchEmailHistory = async () => {
      try {
        setLoadingEmailHistory(true);
        const response = await transactionAPI.getEmailHistory(undefined, category);
        if (response.data.success) {
          setEmailHistory(response.data.data || []);
        }
      } catch (error) {
        console.error('Failed to fetch email history:', error);
      } finally {
        setLoadingEmailHistory(false);
      }
    };

    fetchEmailHistory();
  }, [category]);

  const handleSendEmail = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setIsEmailModalOpen(true);
  };

  const getEmailStatusForTransaction = (transaction: Transaction) => {
    return getEmailStatus(transaction, emailHistory);
  };

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-12 bg-card rounded-lg border">
        <div className="text-muted-foreground">No transactions found for this category.</div>
      </div>
    );
  }

  return (
    <>
      {/* Mobile Cards - Show on small screens */}
      <div className="block md:hidden space-y-3">
        {transactions.map((transaction) => (
          <TransactionCard
            key={transaction._id || transaction.transactionId}
            transaction={transaction}
            onSendEmail={handleSendEmail}
            emailStatus={getEmailStatusForTransaction(transaction)}
            isDuplicate={transaction.isDuplicate || false}
          />
        ))}
      </div>

      {/* Table - Show on medium screens and up */}
      <div className="hidden md:block bg-card rounded-lg border shadow-sm overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold whitespace-nowrap">Team Information</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">Contact Details</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">Payment Information</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">Email Status</TableHead>
                <TableHead className="font-semibold whitespace-nowrap">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => {
                const styles = getCategoryStyles(transaction.category);
                const emailStatus = getEmailStatusForTransaction(transaction);
                const isDuplicate = transaction.isDuplicate || false;
                const isEmailDisabled = isDuplicate || emailStatus === 'sent';
                
                const getEmailStatusDisplay = () => {
                  switch (emailStatus) {
                    case 'sent':
                      return (
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Sent
                        </Badge>
                      );
                    case 'failed':
                      return (
                        <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 gap-1">
                          <XCircle className="h-3 w-3" />
                          Failed
                        </Badge>
                      );
                    default:
                      return (
                        <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 gap-1">
                          <Clock className="h-3 w-3" />
                          Not Sent
                        </Badge>
                      );
                  }
                };
                
                return (
                  <TableRow 
                    key={transaction._id || transaction.transactionId}
                    className={`
                      transition-colors group
                      ${isDuplicate ? 'bg-destructive/10 hover:bg-destructive/20' : 'hover:bg-muted/30'}
                    `}
                  >
                    {/* Team Information */}
                    <TableCell className="py-3">
                      <div className="flex items-start gap-3">
                        <div className={`h-10 w-10 flex items-center justify-center rounded-full ${styles.bg} flex-shrink-0`}>
                          <span className={`text-sm font-semibold ${styles.text}`}>
                            {transaction.category === 'AIFication' ? "AF" : transaction.category.charAt(0)}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="text-sm font-medium text-foreground truncate">
                              {transaction.teamName || 'Unnamed Team'}
                            </div>
                            {isDuplicate && (
                              <Badge variant="destructive" className="gap-1 text-xs">
                                <AlertTriangle className="h-3 w-3" />
                                Duplicate
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                            <User className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{transaction.teamLead || 'No Team Lead'}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Building className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{transaction.institution || 'No institution'}</span>
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    
                    {/* Contact Details */}
                    <TableCell className="py-3">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                          <div className="text-sm text-foreground truncate min-w-0">
                            {transaction.email || 'No email'}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                          <div className="text-sm text-muted-foreground">
                            {transaction.phone || 'No phone'}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    
                    {/* Payment Information */}
                    <TableCell className="py-3">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                          <div className="min-w-0">
                            <div className="text-sm font-mono text-foreground truncate">
                              {transaction.transactionId}
                            </div>
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground pl-5">
                          {transaction.paymentMethod} • {transaction.paymentNumber}
                        </div>
                      </div>
                    </TableCell>
                    
                    {/* Email Status */}
                    <TableCell className="py-3">
                      {getEmailStatusDisplay()}
                    </TableCell>
                    
                    {/* Actions */}
                    <TableCell className="py-3">
                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => handleSendEmail(transaction)}
                          size="sm"
                          className="gap-2 text-xs transition-all group-hover:scale-105"
                          disabled={isEmailDisabled}
                        >
                          <Mail className="h-3.5 w-3.5" />
                          {isEmailDisabled ? (isDuplicate ? 'Duplicate' : 'Sent') : 'Send Email'}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <EmailModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        transaction={selectedTransaction}
        onSendEmail={onSendEmail}
      />
    </>
  );
}