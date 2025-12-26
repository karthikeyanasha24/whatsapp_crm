export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro' | 'enterprise';
  messageLimit: number;
  messagesUsed: number;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  status: 'lead' | 'customer' | 'inactive';
  lastMessage?: string;
  lastMessageTime?: Date;
  tags: string[];
}

export interface Message {
  id: string;
  contactId: string;
  contactName: string;
  contactPhone: string;
  message: string;
  type: 'incoming' | 'outgoing' | 'auto-reply';
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read' | 'failed';
}

export interface Template {
  id: string;
  name: string;
  trigger: string;
  message: string;
  enabled: boolean;
  usageCount: number;
}

export interface Invoice {
  id: string;
  contactId: string;
  contactName: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  dueDate: Date;
  items: { description: string; amount: number }[];
}

export interface Analytics {
  totalMessages: number;
  autoReplies: number;
  activeContacts: number;
  conversionRate: number;
  messagesThisMonth: number;
  revenueThisMonth: number;
}
