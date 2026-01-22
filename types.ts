
import { LucideIcon } from 'lucide-react';

export interface Tool {
  name: string;
  description: string;
  path: string;
  Icon: LucideIcon;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  price: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  tax: number;
  discount: number;
  notes: string;
}
