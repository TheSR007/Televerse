import { useState, FormEvent } from 'react';
import { X, Send } from 'lucide-react';
import { Transaction, EmailData } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
  onSendEmail: (emailData: EmailData) => Promise<void>;
}

const getCategorySubject = (category: string, teamName: string) => {
  const subjects = {
    'AIFication': `Registration Confirmed: AI-FICATION 2025 - Your Journey Begins Now - ${teamName}`,
    'IOTrix': `You're Officially Registered for IOTrix 2025 - ${teamName}`,
    'StealthFlags': `You're Officially Registered for StealthFlags 2025! - ${teamName}`,
    'ApiAvengers': `✅ Your Team is Registered for API Avengers, a Microservice Hackathon 2025! - ${teamName}`
  };
  
  return subjects[category as keyof typeof subjects] || `Registration Confirmation - ${teamName}`;
};

export default function EmailModal({ 
  isOpen, 
  onClose, 
  transaction, 
  onSendEmail 
}: EmailModalProps) {
  const [emailData, setEmailData] = useState({
    recipientEmail: '',
    emailSubject: '',
  });
  const [sending, setSending] = useState(false);

  if (!transaction) return null;

  const initializeSubject = () => {
    if (!emailData.emailSubject && transaction) {
      setEmailData(prev => ({
        ...prev,
        emailSubject: getCategorySubject(transaction.category, transaction.teamName)
      }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    
    try {
      await onSendEmail({
        transactionId: transaction.transactionId,
        category: transaction.category,
        recipientEmail: emailData.recipientEmail,
        emailSubject: emailData.emailSubject || undefined
      });
      
      onClose();
      setEmailData({
        recipientEmail: '',
        emailSubject: ''
      });
    } catch (error) {
    } finally {
      setSending(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onClose();
      setEmailData({
        recipientEmail: '',
        emailSubject: ''
      });
    } else {
      setTimeout(initializeSubject, 100);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Send Transaction Email</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="recipientEmail">Recipient Email *</Label>
            <Input
              id="recipientEmail"
              type="email"
              required
              value={emailData.recipientEmail}
              onChange={(e) => setEmailData(prev => ({ ...prev, recipientEmail: e.target.value }))}
              placeholder="Enter recipient email"
              onFocus={(e) => {
                if (!e.target.value && transaction?.email) {
                  setEmailData(prev => ({ 
                    ...prev, 
                    recipientEmail: transaction.email 
                  }));
                }
              }}
            />
          </div>

          {/* <div className="space-y-2">
            <Label htmlFor="emailSubject">Email Subject</Label>
            <Input
              id="emailSubject"
              type="text"
              value={emailData.emailSubject}
              onChange={(e) => setEmailData(prev => ({ ...prev, emailSubject: e.target.value }))}
              placeholder="Leave empty for category specific subject"
            />
            <p className="text-xs text-muted-foreground">
              Category: {transaction.category} - Subject will be auto-generated if left empty
            </p>
          </div> */}

          <div className="bg-muted p-4 rounded-lg space-y-2">
            <h4 className="text-sm font-semibold">Transaction Details:</h4>
            <div className="text-sm space-y-1 text-muted-foreground">
              <div><strong className="text-foreground">Team:</strong> {transaction.teamName}</div>
              <div><strong className="text-foreground">Lead:</strong> {transaction.teamLead}</div>
              <div><strong className="text-foreground">Transaction ID:</strong> {transaction.transactionId}</div>
              <div><strong className="text-foreground">Category:</strong> {transaction.category}</div>
              <div><strong className="text-foreground">Email:</strong> {transaction.email}</div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={sending || !emailData.recipientEmail}
              className="gap-2"
            >
              <Send className="h-4 w-4" />
              {sending ? 'Sending...' : 'Send Email'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}