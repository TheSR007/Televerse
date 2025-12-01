import axios, { AxiosInstance, AxiosResponse } from 'axios';

const API_BASE_URL = import.meta.env.API_BASE_URL || 'http://localhost:3000';

interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  count?: number;
  summary?: any;
  sent?: number;
  failed?: number;
  results?: any[];
  errors?: any[];
  categories?: string[];
}

export interface Transaction {
  _id?: string;
  transactionId: string;
  category: string;
  teamName: string;
  teamLead: string;
  email: string;
  phone: string;
  institution: string;
  department?: string;
  paymentMethod: string;
  paymentNumber: string;
  timestamp?: string;
  coupon?: string;
  interest?: string;
  query?: string;
  isDuplicate?: boolean;
  duplicateOf?: string[];
  sourceSheet?: string;
  data?: Record<string, any>;
  member2Name?: string;
  member2Email?: string;
  member2Phone?: string;
  member3Name?: string;
  member3Email?: string;
  member3Phone?: string;
  member4Name?: string;
  member4Email?: string;
  member4Phone?: string;
}

export interface TransactionSummary {
  totalTransactions: number;
  totalDuplicates: number;
  categoryCounts: Record<string, number>;
  timestamp?: string;
}

export interface SearchFilters {
  search?: string;
  transactionId?: string;
  category?: string;
  teamName?: string;
  teamLead?: string;
  email?: string;
  phone?: string;
  institution?: string;
  paymentMethod?: string;
}

export interface EmailData {
  transactionId: string;
  category: string;
  recipientEmail: string;
  emailSubject?: string;
}

export interface BulkEmailData {
  emails: EmailData[];
}
export interface EmailRecord {
  _id: string;
  transactionId: string;
  category: string;
  recipientEmail: string;
  emailSubject: string;
  emailContent: string;
  sentAt: string;
  status: 'sent' | 'failed';
  metadata: Record<string, any>;
}

export interface EmailStats {
  total: number;
  sent: number;
  failed: number;
  collection: string;
}

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage = error.response?.data?.error || error.message || 'Network error';
    console.error('API Error:', errorMessage);
    
    if (error.response?.status === 404) {
      error.message = 'Requested resource not found';
    } else if (error.response?.status === 500) {
      error.message = 'Server error, please try again later';
    } else if (error.code === 'NETWORK_ERROR') {
      error.message = 'Network connection failed';
    } else if (error.response?.status === 400) {
      error.message = error.response.data.error || 'Bad request';
    }
    
    return Promise.reject(error);
  }
);

export const transactionAPI = {
  getAllData: (refresh: boolean = false): Promise<AxiosResponse<APIResponse>> => 
    api.get(`/api/docs?refresh=${refresh}`),

  getCategoryData: (category: string, search: string = ''): Promise<AxiosResponse<APIResponse>> => {
    const params: any = {};
    if (search) params.search = search;
    
    return api.get(`/api/docs/category/${category}`, { params });
  },

  searchTransactions: (filters: SearchFilters): Promise<AxiosResponse<APIResponse>> => 
    api.get('/api/docs/search', { params: filters }),

  refreshData: (category?: string): Promise<AxiosResponse<APIResponse>> => {
    const params: any = {};
    if (category) params.category = category;
    return api.get('/api/docs/refresh', { params });
  },

  getDuplicatesReport: (): Promise<AxiosResponse<APIResponse>> => 
    api.get('/api/docs/duplicates'),

  getStats: (): Promise<AxiosResponse<APIResponse>> => 
    api.get('/api/docs/stats'),

  getEmailStats: (): Promise<AxiosResponse<APIResponse>> => 
    api.get('/api/email/stats'),

  sendEmail: (emailData: EmailData): Promise<AxiosResponse<APIResponse>> => 
    api.post('/api/email/send', emailData),

  sendBulkEmails: (emailsData: BulkEmailData): Promise<AxiosResponse<APIResponse>> => 
    api.post('/api/email/send-bulk', emailsData),

  getEmailHistory: (transactionId?: string, category?: string): Promise<AxiosResponse<APIResponse<EmailRecord[]>>> => {
    const params: any = {};
    if (transactionId) params.transactionId = transactionId;
    if (category) params.category = category;
    
    return api.get('/api/email/history', { params });
  
  },
};

export default api;