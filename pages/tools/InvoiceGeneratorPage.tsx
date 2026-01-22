
import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { FileText, Plus, Trash2, Download } from 'lucide-react';
import PageWrapper from '../../components/ui/PageWrapper';
import ToolHeader from '../../components/ToolHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import type { InvoiceItem } from '../../types';

// Fix: Use a type intersection to correctly add properties to the jsPDF instance type,
// which resolves errors where standard jsPDF methods were not found.
type jsPDFWithAutoTable = jsPDF & {
  autoTable: (options: any) => jsPDFWithAutoTable;
  lastAutoTable: {
    finalY: number;
  };
};

const CURRENCY_SYMBOL = '₹';

const InvoiceGeneratorPage: React.FC = () => {
    const [invoiceNumber, setInvoiceNumber] = useState('INV-001');
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
    const [dueDate, setDueDate] = useState('');
    const [items, setItems] = useState<InvoiceItem[]>([{ id: crypto.randomUUID(), description: '', quantity: 1, price: 0 }]);
    const [tax, setTax] = useState(0);
    const [errors, setErrors] = useState<{ clientName?: string; clientEmail?: string; items?: Record<string, string> }>({});


    const handleAddItem = () => {
        setItems([...items, { id: crypto.randomUUID(), description: '', quantity: 1, price: 0 }]);
    };

    const handleRemoveItem = (id: string) => {
        setItems(items.filter(item => item.id !== id));
    };

    const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
        setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
    };
    
    const subtotal = items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    const taxAmount = (subtotal * tax) / 100;
    const total = subtotal + taxAmount;

    const validateForm = () => {
        const newErrors: { clientName?: string; clientEmail?: string; items?: Record<string, string> } = {};
        if (!clientName.trim()) {
            newErrors.clientName = 'Client name is required.';
        }
        if (clientEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail)) {
            newErrors.clientEmail = 'Please enter a valid email address.';
        }
    
        const itemErrors: Record<string, string> = {};
        items.forEach(item => {
            let message = '';
            if (!item.description.trim()) {
                message += 'Description is required. ';
            }
            if (item.quantity <= 0) {
                message += 'Quantity must be > 0. ';
            }
            if (item.price < 0) {
                message += 'Price cannot be negative.';
            }
            if (message) {
                itemErrors[item.id] = message.trim();
            }
        });
    
        if (Object.keys(itemErrors).length > 0) {
            newErrors.items = itemErrors;
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const generatePdf = () => {
        if (!validateForm()) {
            return;
        }

        const doc = new jsPDF() as jsPDFWithAutoTable;
        
        doc.setFontSize(22);
        doc.setFont('helvetica', 'bold');
        doc.text('INVOICE', 14, 22);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Invoice #: ${invoiceNumber}`, 14, 32);
        doc.text(`Issue Date: ${issueDate}`, 14, 38);
        doc.text(`Due Date: ${dueDate}`, 14, 44);

        doc.text('Bill To:', 14, 56);
        doc.setFont('helvetica', 'bold');
        doc.text(clientName, 14, 62);
        doc.setFont('helvetica', 'normal');
        doc.text(clientEmail, 14, 68);

        const tableColumn = ["Description", "Quantity", "Price", "Amount"];
        const tableRows = items.map(item => [item.description, item.quantity, `${CURRENCY_SYMBOL}${item.price.toFixed(2)}`, `${CURRENCY_SYMBOL}${(item.quantity * item.price).toFixed(2)}`]);
        
        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 80,
        });

        const finalY = doc.lastAutoTable.finalY;
        doc.setFontSize(12);
        doc.text(`Subtotal: ${CURRENCY_SYMBOL}${subtotal.toFixed(2)}`, 14, finalY + 10);
        doc.text(`Tax (${tax}%): ${CURRENCY_SYMBOL}${taxAmount.toFixed(2)}`, 14, finalY + 17);
        doc.setFont('helvetica', 'bold');
        doc.text(`Total: ${CURRENCY_SYMBOL}${total.toFixed(2)}`, 14, finalY + 24);

        doc.save(`invoice-${invoiceNumber}.pdf`);
    };

  return (
    <PageWrapper>
      <ToolHeader
        Icon={FileText}
        title="Invoice Generator"
        description="Quickly create and download professional PDF invoices for your clients. Perfect for freelancers and small businesses."
      />
       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
           <Card>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Invoice</h1>
                <Button onClick={generatePdf}><Download size={18} className="mr-2" /> Download PDF</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                    <h2 className="text-xl font-semibold mb-2">Bill To:</h2>
                    <Input placeholder="Client Name" value={clientName} onChange={e => setClientName(e.target.value)} className="mb-2"/>
                    {errors.clientName && <p className="text-red-500 text-sm">{errors.clientName}</p>}
                    <Input placeholder="Client Email" value={clientEmail} onChange={e => setClientEmail(e.target.value)}/>
                    {errors.clientEmail && <p className="text-red-500 text-sm mt-1">{errors.clientEmail}</p>}
                </div>
                <div className="text-right">
                    <div className="flex justify-end items-center mb-2">
                        <label className="mr-2">Invoice #:</label>
                        <Input value={invoiceNumber} onChange={e => setInvoiceNumber(e.target.value)} className="w-32"/>
                    </div>
                     <div className="flex justify-end items-center mb-2">
                        <label className="mr-2">Issue Date:</label>
                        <Input type="date" value={issueDate} onChange={e => setIssueDate(e.target.value)} className="w-40"/>
                    </div>
                     <div className="flex justify-end items-center">
                        <label className="mr-2">Due Date:</label>
                        <Input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-40"/>
                    </div>
                </div>
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b dark:border-gray-700">
                            <th className="text-left p-2">Description</th>
                            <th className="text-center p-2 w-24">Quantity</th>
                            <th className="text-right p-2 w-32">Price</th>
                            <th className="text-right p-2 w-32">Amount</th>
                            <th className="w-12"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map(item => (
                            <tr key={item.id}>
                                <td className="p-2 align-top">
                                  <Input value={item.description} onChange={e => handleItemChange(item.id, 'description', e.target.value)} placeholder="Service or product" />
                                  {errors.items?.[item.id] && <p className="text-red-500 text-xs mt-1">{errors.items[item.id]}</p>}
                                </td>
                                <td className="p-2 align-top"><Input type="number" value={item.quantity} onChange={e => handleItemChange(item.id, 'quantity', Number(e.target.value))} className="text-center" /></td>
                                <td className="p-2 align-top"><Input type="number" value={item.price} onChange={e => handleItemChange(item.id, 'price', Number(e.target.value))} className="text-right" /></td>
                                <td className="p-2 text-right align-top">{CURRENCY_SYMBOL}{(item.quantity * item.price).toFixed(2)}</td>
                                <td className="p-2 text-center align-top">
                                    <Button variant="ghost" size="sm" onClick={() => handleRemoveItem(item.id)}><Trash2 size={16} /></Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <Button variant="secondary" onClick={handleAddItem} className="mt-4"><Plus size={16} className="mr-2"/> Add Item</Button>

            {/* Totals */}
            <div className="flex justify-end mt-8">
                <div className="w-full max-w-xs space-y-2">
                    <div className="flex justify-between"><span>Subtotal</span><span>{CURRENCY_SYMBOL}{subtotal.toFixed(2)}</span></div>
                     <div className="flex justify-between items-center">
                        <span>Tax (%)</span>
                        <Input type="number" value={tax} onChange={e => setTax(Number(e.target.value))} className="w-20 text-right"/>
                    </div>
                    <div className="flex justify-between"><span>Tax Amount</span><span>{CURRENCY_SYMBOL}{taxAmount.toFixed(2)}</span></div>
                    <div className="flex justify-between font-bold text-xl border-t dark:border-gray-700 pt-2"><span>Total</span><span>{CURRENCY_SYMBOL}{total.toFixed(2)}</span></div>
                </div>
            </div>

           </Card>
       </div>
    </PageWrapper>
  );
};

export default InvoiceGeneratorPage;
