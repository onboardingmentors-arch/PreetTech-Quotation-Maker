"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2, Eye, Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Types
type QuoteItem = {
  id: string;
  itemId: string;
  hsnCode: string;
  service: string;
  description: string;
  quantity: number;
  rate: number;
  discount: number;
  discountPercent?: number;
  taxPercent: number;
  amount: number;
};

type PrebuiltPackage = {
  name: string;
  items: Omit<QuoteItem, 'id' | 'amount'>[];
};

const prebuiltPackages: PrebuiltPackage[] = [
  {
    name: 'Eco Website',
    items: [
      { itemId: 'WEB01', hsnCode: '9983', service: 'Eco Website Development', description: 'Template based 5-page static website\n- Mobile Responsive\n- Contact Form', quantity: 1, rate: 3999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Standard Website',
    items: [
      { itemId: 'WEB02', hsnCode: '9983', service: 'Standard Website Development', description: 'Custom designed up to 10 pages\n- Premium UI/UX\n- SEO Optimized\n- Dynamic Contact Forms', quantity: 1, rate: 8999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'E-Commerce Website',
    items: [
      { itemId: 'WEB03', hsnCode: '9983', service: 'E-Commerce Development', description: 'Full featured online store\n- Payment Gateway Integration\n- Inventory Management\n- Up to 50 Products Upload', quantity: 1, rate: 19999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'SMO Basic',
    items: [
      { itemId: 'SMO01', hsnCode: '9983', service: 'Social Media Management (Basic)', description: '12 Posts & 4 Reels per month\n- Platform: FB & IG\n- Basic Monthly Reporting', quantity: 1, rate: 9999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'SMO Standard',
    items: [
      { itemId: 'SMO02', hsnCode: '9983', service: 'Social Media Management (Standard)', description: '20 Posts & 8 Reels per month\n- Platform: FB, IG & LinkedIn\n- Ad Campaign Management\n- Weekly Reporting', quantity: 1, rate: 14999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'SEO Monthly',
    items: [
      { itemId: 'SEO01', hsnCode: '9983', service: 'Search Engine Optimization', description: 'Monthly SEO Services\n- On-page & Off-page SEO\n- 15 Keywords Ranking\n- Backlink Creation', quantity: 1, rate: 7999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Logo & Branding',
    items: [
      { itemId: 'DES01', hsnCode: '9983', service: 'Logo & Brand Identity', description: 'Complete branding kit\n- 3 Logo Concepts\n- Letterhead & Business Card Design\n- Social Media Kit', quantity: 1, rate: 4999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Hosting & Domain',
    items: [
      { itemId: 'HOS01', hsnCode: '9983', service: 'Web Hosting (1 Year)', description: 'Premium Cloud Hosting with 99.9% Uptime', quantity: 1, rate: 3500, discount: 0, taxPercent: 18 },
      { itemId: 'DOM01', hsnCode: '9983', service: 'Domain Name (1 Year)', description: '.com / .in domain registration', quantity: 1, rate: 899, discount: 0, taxPercent: 18 },
      { itemId: 'SSL01', hsnCode: '9983', service: 'SSL Certificate (1 Year)', description: 'Standard SSL Security', quantity: 1, rate: 999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'App Development',
    items: [
      { itemId: 'APP01', hsnCode: '9983', service: 'Mobile App Development', description: 'Cross-platform app (Android & iOS)\n- UI/UX Design\n- API Integration\n- Play Store & App Store Publishing', quantity: 1, rate: 49999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Monthly Maintenance',
    items: [
      { itemId: 'MNT01', hsnCode: '9983', service: 'Website Maintenance', description: 'Monthly security updates, backups, and content updates (up to 5 hours)', quantity: 1, rate: 1999, discount: 0, taxPercent: 18 }
    ]
  }
];

function numberToWords(amount: number): string {
  const num = Math.round(amount);
  if (num === 0) return 'Zero';
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const twoDigits = (n: number) => n < 20 ? ones[n] : `${tens[Math.floor(n / 10)]}${n % 10 ? ' ' + ones[n % 10] : ''}`;
  const threeDigits = (n: number) => n >= 100 ? `${ones[Math.floor(n / 100)]} Hundred${n % 100 ? ' ' + twoDigits(n % 100) : ''}` : twoDigits(n);
  const parts: string[] = [];
  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const rest = num % 1000;
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (rest) parts.push(threeDigits(rest));
  return parts.join(' ');
}

export default function CreateInvoicePage() {
  const [items, setItems] = useState<QuoteItem[]>([
    { id: '1', itemId: 'SKU0001', hsnCode: '9983', service: '', description: '', quantity: 1, rate: 0, discount: 0, taxPercent: 18, amount: 0 }
  ]);

  const [clientData, setClientData] = useState({
    name: '', company: '', email: '', phone: '', address: '', gst: '', placeOfSupply: 'Uttarakhand(5)', deliveryLocation: ''
  });

  const [supplierData, setSupplierData] = useState({
    name: 'Preet Tech',
    address: 'Preet Tech, near Krishna Hospital,\nSubhash Nagar, Haldwani.,\nNainital (Uttarakhand- 5)\nIndia - 263139',
    gstin: '05LSVPS7650A1Z4'
  });

  const [quoteData, setQuoteData] = useState(() => ({
    number: `PT-INV-${new Date().getFullYear()}-001`,
    date: new Date().toISOString().split('T')[0],
    deliveryDate: '',
    validUntil: '',
    preparedBy: 'Aman Mishra',
    paymentTerms: '50% Advance',
    currency: 'INR'
  }));

  useEffect(() => {
    setQuoteData(prev => ({
      ...prev,
      number: `PT-INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`
    }));
  }, []);

  const calculateAmount = (item: QuoteItem) => {
    const base = item.quantity * item.rate;
    const afterDiscount = base - item.discount;
    const tax = afterDiscount * (item.taxPercent / 100);
    return afterDiscount + tax;
  };

  const updateItem = (id: string, field: keyof QuoteItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        // Recalculate discount and amount
        if (['quantity', 'rate', 'discountPercent', 'taxPercent'].includes(field)) {
          updated.discount = (updated.quantity * updated.rate) * ((updated.discountPercent ?? 0) / 100);
          updated.amount = calculateAmount(updated);
        }
        return updated;
      }
      return item;
    }));
  };

  const addItem = () => {
    setItems([...items, { id: Math.random().toString(), itemId: '', hsnCode: '9983', service: '', description: '', quantity: 1, rate: 0, discount: 0, taxPercent: 18, amount: 0 }]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const applyPackage = (pkg: PrebuiltPackage) => {
    const newItems = pkg.items.map(item => {
      const newItem = { ...item, id: Math.random().toString(), amount: 0 };
      newItem.amount = calculateAmount(newItem as QuoteItem);
      return newItem;
    });
    setItems([...items, ...newItems as QuoteItem[]]);
  };

  // Totals
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  const totalDiscount = items.reduce((sum, item) => sum + item.discount, 0);
  const totalTax = items.reduce((sum, item) => sum + ((item.quantity * item.rate - item.discount) * (item.taxPercent / 100)), 0);
  const grandTotal = subtotal - totalDiscount + totalTax;

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          supplierData,
          clientData,
          quoteData,
          totals: { subtotal, totalDiscount, totalTax, grandTotal },
          docType: "invoice"
        })
      });

      if (!response.ok) throw new Error('Failed to generate PDF');

      // Create a blob from the PDF stream
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice-${quoteData.number}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      console.error(error);
      alert("Failed to generate PDF. Check console for details.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Pagination Logic Approximation
  const ITEMS_PER_FIRST_PAGE = 8;
  const ITEMS_PER_NEXT_PAGE = 22;
  const ITEMS_PER_LAST_PAGE = 14; 

  const pages: { items: typeof items, isFirst: boolean, isLast: boolean }[] = [];
  const remainingItems = [...items];
  
  if (remainingItems.length <= ITEMS_PER_FIRST_PAGE) {
    pages.push({ items: remainingItems, isFirst: true, isLast: true });
  } else {
    pages.push({ items: remainingItems.splice(0, ITEMS_PER_FIRST_PAGE), isFirst: true, isLast: false });
    while (remainingItems.length > 0) {
      if (remainingItems.length <= ITEMS_PER_LAST_PAGE) {
        pages.push({ items: remainingItems.splice(0, ITEMS_PER_LAST_PAGE), isFirst: false, isLast: true });
      } else if (remainingItems.length <= ITEMS_PER_NEXT_PAGE) {
        pages.push({ items: remainingItems.splice(0, ITEMS_PER_NEXT_PAGE), isFirst: false, isLast: false });
        pages.push({ items: [], isFirst: false, isLast: true }); // Empty page for footer
      } else {
        pages.push({ items: remainingItems.splice(0, ITEMS_PER_NEXT_PAGE), isFirst: false, isLast: false });
      }
    }
  }

  return (
    <div className="max-w-[1600px] mx-auto h-[calc(100vh-120px)] flex gap-6">
      
      {/* LEFT COLUMN: Builder Form */}
      <div className="flex-1 overflow-y-auto pr-2 pb-10 space-y-6">
        
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Create Invoice</h1>
          <div className="flex gap-2">
            <Button variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50">Save as Draft</Button>
            <Button 
              className="bg-blue-600 hover:bg-blue-700" 
              onClick={handleGeneratePDF}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating...' : 'Generate PDF'}
            </Button>
          </div>
        </div>

        {/* Prebuilt Packages */}
        <Card className="border-blue-100 shadow-sm bg-blue-50/50">
          <CardHeader className="py-4 px-6 border-b border-blue-100">
            <CardTitle className="text-sm text-blue-800 font-semibold flex items-center">
              <Plus size={16} className="mr-2" /> Quick Add Packages
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 flex flex-wrap gap-2">
            {prebuiltPackages.map(pkg => (
              <Button 
                key={pkg.name} 
                variant="outline" 
                size="sm"
                className="bg-white hover:bg-blue-100 text-blue-700 border-blue-200"
                onClick={() => applyPackage(pkg)}
              >
                + {pkg.name}
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Quotation Metadata */}
        <Card className="shadow-sm">
          <CardHeader className="py-4 px-6 border-b border-gray-100">
            <CardTitle className="text-sm font-semibold">Document Details</CardTitle>
          </CardHeader>
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label>Invoice Number</Label>
              <Input value={quoteData.number} onChange={e => setQuoteData({...quoteData, number: e.target.value})} className="bg-gray-50 font-mono text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input type="date" value={quoteData.date} onChange={e => setQuoteData({...quoteData, date: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Delivery/Dispatch Date</Label>
              <Input type="date" value={quoteData.deliveryDate} onChange={e => setQuoteData({...quoteData, deliveryDate: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Due Date</Label>
              <Input type="date" value={quoteData.validUntil} onChange={e => setQuoteData({...quoteData, validUntil: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Prepared By</Label>
              <Input value={quoteData.preparedBy} onChange={e => setQuoteData({...quoteData, preparedBy: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Payment Terms</Label>
              <Select value={quoteData.paymentTerms} onValueChange={(v) => { if(v) setQuoteData({...quoteData, paymentTerms: v}) }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select terms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="100% Advance">100% Advance</SelectItem>
                  <SelectItem value="50% Advance">50% Advance</SelectItem>
                  <SelectItem value="Net 15">Net 15</SelectItem>
                  <SelectItem value="Net 30">Net 30</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Currency</Label>
              <Select value={quoteData.currency} onValueChange={(v) => { if(v) setQuoteData({...quoteData, currency: v}) }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INR">INR (₹)</SelectItem>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Supplier & Client Info */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Supplier Info */}
          <Card className="shadow-sm">
            <CardHeader className="py-4 px-6 border-b border-gray-100">
              <CardTitle className="text-sm font-semibold">Supplier Details</CardTitle>
            </CardHeader>
            <CardContent className="p-6 flex flex-col gap-4">
              <div className="space-y-1.5">
                <Label>Company Name</Label>
                <Input value={supplierData.name} onChange={e => setSupplierData({...supplierData, name: e.target.value})} />
              </div>
              <div className="space-y-1.5">
                <Label>Address</Label>
                <Textarea className="min-h-24" value={supplierData.address} onChange={e => setSupplierData({...supplierData, address: e.target.value})} />
              </div>
              <div className="space-y-1.5">
                <Label>GSTIN</Label>
                <Input value={supplierData.gstin} onChange={e => setSupplierData({...supplierData, gstin: e.target.value})} />
              </div>
            </CardContent>
          </Card>

          {/* Client Info */}
          <Card className="shadow-sm">
            <CardHeader className="py-4 px-6 border-b border-gray-100 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold">Buyer Details</CardTitle>
              <Button variant="ghost" size="sm" className="h-8 text-blue-600 hover:bg-blue-50">
                <Search size={14} className="mr-2" /> Search
              </Button>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Client Name</Label>
                <Input placeholder="e.g. Rahul Sharma" value={clientData.name} onChange={e => setClientData({...clientData, name: e.target.value})} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" placeholder="client@example.com" value={clientData.email} onChange={e => setClientData({...clientData, email: e.target.value})} />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <Label>Buyer Address</Label>
                <Textarea placeholder="Buyer address..." className="h-10 min-h-10" value={clientData.address} onChange={e => setClientData({...clientData, address: e.target.value})} />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <Label>Delivery Location</Label>
                <Textarea placeholder="Delivery address (if different)" className="h-10 min-h-10" value={clientData.deliveryLocation} onChange={e => setClientData({...clientData, deliveryLocation: e.target.value})} />
              </div>
              <div className="space-y-1.5">
                <Label>GST Number</Label>
                <Input placeholder="22AAAAA0000A1Z5" value={clientData.gst} onChange={e => setClientData({...clientData, gst: e.target.value})} />
              </div>
              <div className="space-y-1.5">
                <Label>Place of Supply</Label>
                <Input placeholder="State/Code e.g. Uttarakhand(5)" value={clientData.placeOfSupply} onChange={e => setClientData({...clientData, placeOfSupply: e.target.value})} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pricing Table */}
        <Card className="shadow-sm">
          <CardHeader className="py-4 px-6 border-b border-gray-100 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold">Service Details</CardTitle>
            <Button size="sm" variant="outline" onClick={addItem} className="h-8 text-blue-600 border-blue-200 hover:bg-blue-50">
              <Plus size={14} className="mr-2" /> Add Item
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 font-medium w-1/3">Service & Description</th>
                    <th className="px-4 py-3 font-medium w-24">Item/HSN Code</th>
                    <th className="px-4 py-3 font-medium w-16 text-center">Qty</th>
                    <th className="px-4 py-3 font-medium w-24 text-right">Rate</th>
                    <th className="px-4 py-3 font-medium w-24 text-right">Discount (%)</th>
                    <th className="px-4 py-3 font-medium w-16 text-center">Tax %</th>
                    <th className="px-4 py-3 font-medium w-28 text-right">Amount</th>
                    <th className="px-4 py-3 font-medium w-12 text-center"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 bg-white">
                      <td className="px-4 py-3">
                        <Input 
                          placeholder="Service name" 
                          className="mb-2 h-8 font-medium border-gray-200"
                          value={item.service}
                          onChange={e => updateItem(item.id, 'service', e.target.value)}
                        />
                        <Textarea 
                          placeholder="Description..." 
                          className="min-h-10 text-xs h-10 border-gray-200"
                          value={item.description}
                          onChange={e => updateItem(item.id, 'description', e.target.value)}
                        />
                      </td>
                      <td className="px-4 py-3 space-y-2">
                        <Input placeholder="Item ID" className="h-8 px-2 text-xs" value={item.itemId} onChange={e => updateItem(item.id, 'itemId', e.target.value)} />
                        <Input placeholder="HSN/SAC" className="h-8 px-2 text-xs" value={item.hsnCode} onChange={e => updateItem(item.id, 'hsnCode', e.target.value)} />
                      </td>
                      <td className="px-4 py-3">
                        <Input type="number" min="1" className="h-8 text-center px-1" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))} />
                      </td>
                      <td className="px-4 py-3">
                        <Input type="number" className="h-8 text-right px-2" value={item.rate} onChange={e => updateItem(item.id, 'rate', Number(e.target.value))} />
                      </td>
                      <td className="px-4 py-3">
                        <Input type="number" min={0} max={100} className="h-8 text-right px-2" value={item.discountPercent ?? 0} onChange={e => updateItem(item.id, 'discountPercent', Number(e.target.value))} />
                      </td>
                      <td className="px-4 py-3">
                        <Input type="number" className="h-8 text-center px-1" value={item.taxPercent} onChange={e => updateItem(item.id, 'taxPercent', Number(e.target.value))} />
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-gray-900 bg-gray-50/50">
                        ₹{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 p-1 rounded hover:bg-red-50 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Totals Section */}
            <div className="bg-gray-50/50 p-6 flex justify-end">
              <div className="w-72 space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal:</span>
                  <span className="font-medium">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm text-red-500">
                  <span>Discount:</span>
                  <span className="font-medium">-₹{totalDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Tax (GST):</span>
                  <span className="font-medium">+₹{totalTax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="h-px bg-gray-200 my-2"></div>
                <div className="flex justify-between text-base font-bold text-gray-900">
                  <span>Grand Total:</span>
                  <span>₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* RIGHT COLUMN: Live Preview */}
      <div className="w-125 shrink-0 xl:w-150 bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden flex flex-col sticky top-0 h-[calc(100vh-140px)]">
        <div className="bg-gray-900 text-white p-3 flex justify-between items-center text-sm font-medium z-10 shrink-0">
          <div className="flex items-center gap-2">
            <Eye size={16} className="text-blue-400" />
            Live Document Preview
          </div>
          <div className="text-gray-400 text-xs">{pages.length} Page{pages.length > 1 ? 's' : ''}</div>
        </div>
        
        {/* Render actual preview inside a scaled container */}
        <div className="flex-1 overflow-auto bg-gray-100 py-8 custom-scrollbar">
          {/* Scaled wrapper to prevent flexbox cutoff */}
          <div className="mx-auto flex flex-col gap-6 pb-8 items-center transition-all">
          {pages.map((page, pageIdx) => (
            <div key={pageIdx} className="w-[126mm] h-[178.2mm] xl:w-[157.5mm] xl:h-[222.75mm] relative">
              {/* A4 Sheet wrapper */}
              <div className="bg-white shadow-md absolute top-0 left-0 w-[210mm] min-h-[297mm] h-[297mm] transform origin-top-left scale-[0.6] xl:scale-[0.75]">
                {/* Content overlay */}
                <div className="relative z-10 p-10 h-full flex flex-col">
                  <div className="border border-slate-300 text-[11px] text-slate-900 flex flex-col flex-1 bg-white">
                    
                    {page.isFirst && (
                      <>
                        {/* Top Accent Bar */}
                        <div className="h-1.5 bg-[#008EF0] w-full" />
                        {/* Header Row */}
                        <div className="flex justify-between items-center p-5 border-b border-slate-300 bg-slate-50/60">
                          <div className="flex items-center">
                            <img src="/logo.png" alt="Preet Tech" className="h-12 w-auto object-contain" />
                          </div>
                          <div className="text-right">
                            <p className="text-[10px] font-semibold uppercase tracking-widest text-blue-600 mb-0.5">Tax Invoice</p>
                            <p className="text-xl font-bold text-slate-900 tracking-tight">{quoteData.number}</p>
                            <p className="text-[10px] text-slate-500 mt-0.5">Date: {quoteData.date}</p>
                          </div>
                        </div>

                        {/* Addresses Row */}
                        <div className="grid grid-cols-3 border-b border-slate-300">
                          <div className="p-3.5 border-r border-slate-300">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#183a6b] mb-1.5">Billing From</p>
                            <p className="font-bold text-slate-900">{supplierData.name}</p>
                            <p className="whitespace-pre-wrap text-slate-600 leading-relaxed mt-0.5">{supplierData.address}</p>
                            <p className="mt-2 font-semibold text-slate-800">GSTIN: <span className="font-normal text-slate-700">{supplierData.gstin}</span></p>
                          </div>
                          <div className="p-3.5 border-r border-slate-300">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#183a6b] mb-1.5">Billing To</p>
                            <p className="font-bold text-slate-900">{clientData.name || 'Hotel Amardeep'}</p>
                            <p className="whitespace-pre-wrap text-slate-600 leading-relaxed mt-0.5">{clientData.address}</p>
                            {clientData.gst && <p className="mt-2 font-semibold text-slate-800">GSTIN: <span className="font-normal text-slate-700">{clientData.gst}</span></p>}
                            {clientData.placeOfSupply && <p className="mt-1 font-semibold text-slate-800">Place of Supply: <span className="font-normal text-slate-700">{clientData.placeOfSupply}</span></p>}
                          </div>
                          <div className="p-3.5">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#183a6b] mb-1.5">Billing Address</p>
                            <p className="font-bold text-slate-900">{clientData.name || 'Hotel Amardeep'}</p>
                            <p className="whitespace-pre-wrap text-slate-600 leading-relaxed mt-0.5">{clientData.deliveryLocation || clientData.address}</p>
                          </div>
                        </div>

                        {/* Invoice Details */}
                        <div className="border-b border-slate-300">
                          <div className="text-center text-[10px] font-bold uppercase tracking-wider text-[#183a6b] py-1.5 border-b border-slate-300 bg-slate-50">Invoice Details</div>
                          <div className="grid grid-cols-2 p-3.5 gap-x-8">
                             <div className="grid grid-cols-2 gap-y-1.5">
                               <span className="font-semibold text-slate-600">Invoice Number</span> <span className="font-semibold text-slate-900">{quoteData.number}</span>
                               <span className="font-semibold text-slate-600">Delivery/Dispatch Date</span> <span className="text-slate-800">{quoteData.deliveryDate || '-'}</span>
                               <span className="font-semibold text-slate-600">No of Items</span> <span className="text-slate-800">{items.length}</span>
                             </div>
                             <div className="grid grid-cols-2 gap-y-1.5">
                               <span className="font-semibold text-slate-600">Invoice Date</span> <span className="text-slate-800">{quoteData.date}</span>
                               <span className="font-semibold text-slate-600">Amendment</span> <span className="text-slate-800">0</span>
                               <span className="font-semibold text-slate-600">Total Amount</span> <span className="font-bold text-[#183a6b] tabular-nums">₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                             </div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Table */}
                    <div className="border-b border-slate-300">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-300 bg-[#183a6b] text-white text-[10px] uppercase tracking-wider">
                            <th className="p-2 border-r border-slate-400/30 font-semibold text-center w-8">#</th>
                            <th className="p-2 border-r border-slate-400/30 font-semibold text-left">Description</th>
                            <th className="p-2 border-r border-slate-400/30 font-semibold text-center w-24">HSN/SAC</th>
                            <th className="p-2 border-r border-slate-400/30 font-semibold text-right w-20">Qty</th>
                            <th className="p-2 border-r border-slate-400/30 font-semibold text-right w-24">Rate</th>
                            <th className="p-2 border-r border-slate-400/30 font-semibold text-right w-28">Taxable Amt</th>
                            <th className="p-2 font-semibold text-right w-28">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {page.items.map((item) => {
                            const globalIdx = items.findIndex(i => i.id === item.id);
                            const taxable = item.quantity * item.rate - item.discount;
                            return (
                            <tr key={item.id} className="border-b border-slate-200 last:border-b-0">
                              <td className="p-2.5 border-r border-slate-200 text-center align-top text-slate-600">{globalIdx + 1}</td>
                              <td className="p-2.5 border-r border-slate-200 align-top">
                                <p className="uppercase font-semibold text-slate-900">{item.service || 'SERVICE NAME'}</p>
                                <p className="text-slate-500 mt-1 text-[10px]">Item ID: <span className="font-medium text-slate-700">{item.itemId || 'SKU00011'}</span></p>
                              </td>
                              <td className="p-2.5 border-r border-slate-200 text-center align-top text-slate-700">{item.hsnCode || '9983'}</td>
                              <td className="p-2.5 border-r border-slate-200 text-right align-top tabular-nums text-slate-700">{item.quantity.toFixed(2)} Nos</td>
                              <td className="p-2.5 border-r border-slate-200 text-right align-top tabular-nums text-slate-700">₹{item.rate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                              <td className="p-2.5 border-r border-slate-200 text-right align-top tabular-nums text-slate-700">₹{taxable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                              <td className="p-2.5 text-right align-top font-semibold tabular-nums text-slate-900">₹{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                            </tr>
                          )})}
                        </tbody>
                      </table>
                    </div>

                    {page.isLast && (
                      <>
                        {/* Totals & Tax */}
                        <div className="border-b border-gray-600 flex">
                          <div className="w-1/2 p-3 border-r border-gray-600">
                            <div className="flex gap-4 items-start">
                              <span className="font-bold whitespace-nowrap text-xs">Invoice Amount</span>
                              <span className="text-xs">Rupees {numberToWords(grandTotal)} Only</span>
                            </div>
                          </div>
                          <div className="w-1/2 p-3 flex flex-col items-end">
                             <div className="flex justify-between w-62.5 mb-3">
                               <span className="font-bold">Total :</span>
                               <span className="font-bold">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                             </div>
                             <table className="w-62.5 border-collapse border border-gray-600 text-center mb-3">
                               <thead>
                                 <tr className="border-b border-gray-600 bg-gray-50/50">
                                   <th className="p-1.5 border-r border-gray-600 font-bold">CGST</th>
                                   <th className="p-1.5 border-r border-gray-600 font-bold">SGST</th>
                                   <th className="p-1.5 border-r border-gray-600 font-bold">IGST</th>
                                   <th className="p-1.5 font-bold">Cess</th>
                                 </tr>
                               </thead>
                               <tbody>
                                 <tr>
                                   <td className="p-1.5 border-r border-gray-600">₹{(totalTax/2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                                   <td className="p-1.5 border-r border-gray-600">₹{(totalTax/2).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                                   <td className="p-1.5 border-r border-gray-600">₹0.00</td>
                                   <td className="p-1.5">₹0.00</td>
                                 </tr>
                               </tbody>
                             </table>
                             
                             <div className="w-62.5 space-y-1.5">
                               <div className="flex justify-between">
                                 <span className="font-bold">Total Tax :</span>
                                 <span>₹{totalTax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                               </div>
                               <div className="flex justify-between">
                                 <span className="font-bold">Total (after tax) :</span>
                                 <span className="font-bold">₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                               </div>
                               <div className="flex justify-between text-xs mt-1 pt-1">
                                 <span className="font-bold">Grand Total :</span>
                                 <span className="font-bold">₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                               </div>
                             </div>
                          </div>
                        </div>

                        {/* Terms & Conditions */}
                        <div className="border-b border-gray-600 p-3">
                          <p className="font-bold mb-2">Terms And Conditions:</p>
                          <p>This is a computer generated document</p>
                        </div>

                        {/* Bank Details & Signature */}
                        <div className="p-3 flex justify-between bg-white">
                          <div className="w-[70%]">
                            <p className="font-bold mb-2">Bank Details:</p>
                            <div className="grid grid-cols-3 gap-2">
                              <div>
                                <p>Bank Name: Union Bank of<br/>India</p>
                                <p className="mt-1">Branch: Haldwani</p>
                                <p>SWIFT Code: -</p>
                              </div>
                              <div>
                                <p>A/C Name: Preet Tech</p>
                                <p className="mt-5">IFSC: UBIN0816884</p>
                              </div>
                              <div>
                                <p>A/C Number:<br/>168811010000050</p>
                                <p className="mt-1">MICR: NA</p>
                              </div>
                            </div>
                          </div>
                          <div className="w-[30%] flex flex-col items-center justify-between pt-1">
                             <p className="text-[10px] w-full text-center pr-4">For Preet Tech</p>
                             <div className="h-14 flex items-center justify-center w-full">
                               <img src="/signature.png" alt="Authorised Signatory" className="h-16 w-auto object-contain mx-auto my-1" />
                             </div>
                             <p className="text-[10px] w-full text-center pr-4">Authorised Signatory</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}
