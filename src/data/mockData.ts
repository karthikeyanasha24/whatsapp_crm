import { User, Contact, Message, Template, Invoice, Analytics } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Rajesh Kumar',
  email: 'rajesh@example.com',
  plan: 'pro',
  messageLimit: 1000,
  messagesUsed: 347,
};

export const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    phone: '+91 98765 43210',
    email: 'priya@email.com',
    status: 'customer',
    lastMessage: 'Thank you for the quick response!',
    lastMessageTime: new Date('2024-01-15T14:30:00'),
    tags: ['premium', 'regular'],
  },
  {
    id: '2',
    name: 'Amit Patel',
    phone: '+91 98765 43211',
    status: 'lead',
    lastMessage: 'What are your prices?',
    lastMessageTime: new Date('2024-01-15T12:15:00'),
    tags: ['new'],
  },
  {
    id: '3',
    name: 'Sneha Reddy',
    phone: '+91 98765 43212',
    email: 'sneha@email.com',
    status: 'customer',
    lastMessage: 'When will my order arrive?',
    lastMessageTime: new Date('2024-01-14T16:45:00'),
    tags: ['regular'],
  },
];

export const mockMessages: Message[] = [
  {
    id: '1',
    contactId: '1',
    contactName: 'Priya Sharma',
    contactPhone: '+91 98765 43210',
    message: 'Hi, do you have this in stock?',
    type: 'incoming',
    timestamp: new Date('2024-01-15T14:25:00'),
    status: 'read',
  },
  {
    id: '2',
    contactId: '1',
    contactName: 'Priya Sharma',
    contactPhone: '+91 98765 43210',
    message: 'Yes, we have it available. Would you like to place an order?',
    type: 'auto-reply',
    timestamp: new Date('2024-01-15T14:25:30'),
    status: 'read',
  },
  {
    id: '3',
    contactId: '2',
    contactName: 'Amit Patel',
    contactPhone: '+91 98765 43211',
    message: 'What are your prices?',
    type: 'incoming',
    timestamp: new Date('2024-01-15T12:15:00'),
    status: 'delivered',
  },
];

export const mockTemplates: Template[] = [
  {
    id: '1',
    name: 'Welcome Message',
    trigger: 'hi|hello|hey',
    message: 'Hello! Welcome to our store. How can I help you today?',
    enabled: true,
    usageCount: 145,
  },
  {
    id: '2',
    name: 'Price Inquiry',
    trigger: 'price|cost|rate',
    message: 'Thank you for your interest! Our prices start from ₹499. Would you like to know more about specific products?',
    enabled: true,
    usageCount: 89,
  },
  {
    id: '3',
    name: 'Business Hours',
    trigger: 'timing|hours|open',
    message: 'We are open Monday to Saturday, 10 AM to 7 PM. Feel free to visit us or shop online anytime!',
    enabled: true,
    usageCount: 56,
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    contactId: '1',
    contactName: 'Priya Sharma',
    amount: 2500,
    status: 'paid',
    dueDate: new Date('2024-01-10'),
    items: [
      { description: 'Product A', amount: 1500 },
      { description: 'Product B', amount: 1000 },
    ],
  },
  {
    id: '2',
    contactId: '3',
    contactName: 'Sneha Reddy',
    amount: 3500,
    status: 'sent',
    dueDate: new Date('2024-01-20'),
    items: [
      { description: 'Service Package', amount: 3500 },
    ],
  },
];

export const mockAnalytics: Analytics = {
  totalMessages: 1247,
  autoReplies: 856,
  activeContacts: 43,
  conversionRate: 23.5,
  messagesThisMonth: 347,
  revenueThisMonth: 45000,
};
