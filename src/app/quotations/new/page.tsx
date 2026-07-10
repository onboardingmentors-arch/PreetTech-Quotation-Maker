"use client";

import React, { useState } from 'react';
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
  service: string;
  description: string;
  quantity: number;
  rate: number;
  discount: number;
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
      { service: 'Eco Website Development', description: 'Template based 5-page static website\\n- Mobile Responsive\\n- Contact Form', quantity: 1, rate: 3999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Standard Website',
    items: [
      { service: 'Standard Website Development', description: 'Custom designed up to 10 pages\\n- Premium UI/UX\\n- SEO Optimized\\n- Dynamic Contact Forms', quantity: 1, rate: 8999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'E-Commerce Website',
    items: [
      { service: 'E-Commerce Development', description: 'Full featured online store\\n- Payment Gateway Integration\\n- Inventory Management\\n- Up to 50 Products Upload', quantity: 1, rate: 19999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'SMO Basic',
    items: [
      { service: 'Social Media Management (Basic)', description: '12 Posts & 4 Reels per month\\n- Platform: FB & IG\\n- Basic Monthly Reporting', quantity: 1, rate: 9999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'SMO Standard',
    items: [
      { service: 'Social Media Management (Standard)', description: '20 Posts & 8 Reels per month\\n- Platform: FB, IG & LinkedIn\\n- Ad Campaign Management\\n- Weekly Reporting', quantity: 1, rate: 14999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'SEO Monthly',
    items: [
      { service: 'Search Engine Optimization', description: 'Monthly SEO Services\\n- On-page & Off-page SEO\\n- 15 Keywords Ranking\\n- Backlink Creation', quantity: 1, rate: 7999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Logo & Branding',
    items: [
      { service: 'Logo & Brand Identity', description: 'Complete branding kit\\n- 3 Logo Concepts\\n- Letterhead & Business Card Design\\n- Social Media Kit', quantity: 1, rate: 4999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Hosting & Domain',
    items: [
      { service: 'Web Hosting (1 Year)', description: 'Premium Cloud Hosting with 99.9% Uptime', quantity: 1, rate: 3500, discount: 0, taxPercent: 18 },
      { service: 'Domain Name (1 Year)', description: '.com / .in domain registration', quantity: 1, rate: 899, discount: 0, taxPercent: 18 },
      { service: 'SSL Certificate (1 Year)', description: 'Standard SSL Security', quantity: 1, rate: 999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'App Development',
    items: [
      { service: 'Mobile App Development', description: 'Cross-platform app (Android & iOS)\\n- UI/UX Design\\n- API Integration\\n- Play Store & App Store Publishing', quantity: 1, rate: 49999, discount: 0, taxPercent: 18 }
    ]
  },
  {
    name: 'Monthly Maintenance',
    items: [
      { service: 'Website Maintenance', description: 'Monthly security updates, backups, and content updates (up to 5 hours)', quantity: 1, rate: 1999, discount: 0, taxPercent: 18 }
    ]
  }
];

export default function CreateQuotationPage() {
  const [items, setItems] = useState<QuoteItem[]>([
    { id: '1', service: '', description: '', quantity: 1, rate: 0, discount: 0, taxPercent: 18, amount: 0 }
  ]);

  const [clientData, setClientData] = useState({
    name: '', company: '', email: '', phone: '', address: '', gst: ''
  });

  const [quoteData, setQuoteData] = useState(() => ({
    number: `PT-QTN-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    date: new Date().toISOString().split('T')[0],
    validUntil: '',
    preparedBy: 'Aman Mishra',
    paymentTerms: '50% Advance',
    currency: 'INR'
  }));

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
        // Recalculate amount
        if (['quantity', 'rate', 'discount', 'taxPercent'].includes(field)) {
          updated.amount = calculateAmount(updated);
        }
        return updated;
      }
      return item;
    }));
  };

  const addItem = () => {
    setItems([...items, { id: Math.random().toString(), service: '', description: '', quantity: 1, rate: 0, discount: 0, taxPercent: 18, amount: 0 }]);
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
          clientData,
          quoteData,
          totals: { subtotal, totalDiscount, totalTax, grandTotal }
        })
      });

      if (!response.ok) throw new Error('Failed to generate PDF');

      // Create a blob from the PDF stream
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Quotation-${quoteData.number}.pdf`;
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

  return (
    <div className="max-w-[1600px] mx-auto h-[calc(100vh-120px)] flex gap-6">
      
      {/* LEFT COLUMN: Builder Form */}
      <div className="flex-1 overflow-y-auto pr-2 pb-10 space-y-6">
        
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Create Quotation</h1>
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
              <Label>Quotation Number</Label>
              <Input value={quoteData.number} onChange={e => setQuoteData({...quoteData, number: e.target.value})} className="bg-gray-50 font-mono text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label>Date</Label>
              <Input type="date" value={quoteData.date} onChange={e => setQuoteData({...quoteData, date: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Valid Until</Label>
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

        {/* Client Info */}
        <Card className="shadow-sm">
          <CardHeader className="py-4 px-6 border-b border-gray-100 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold">Client Information</CardTitle>
            <Button variant="ghost" size="sm" className="h-8 text-blue-600 hover:bg-blue-50">
              <Search size={14} className="mr-2" /> Search Database
            </Button>
          </CardHeader>
          <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Client Name</Label>
              <Input placeholder="e.g. Rahul Sharma" value={clientData.name} onChange={e => setClientData({...clientData, name: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Company Name</Label>
              <Input placeholder="e.g. Tech Solutions Pvt Ltd" value={clientData.company} onChange={e => setClientData({...clientData, company: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input type="email" placeholder="client@example.com" value={clientData.email} onChange={e => setClientData({...clientData, email: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input placeholder="+91 9876543210" value={clientData.phone} onChange={e => setClientData({...clientData, phone: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>Address</Label>
              <Textarea placeholder="Client address..." className="h-10 min-h-10" value={clientData.address} onChange={e => setClientData({...clientData, address: e.target.value})} />
            </div>
            <div className="space-y-1.5">
              <Label>GST Number</Label>
              <Input placeholder="22AAAAA0000A1Z5" value={clientData.gst} onChange={e => setClientData({...clientData, gst: e.target.value})} />
            </div>
          </CardContent>
        </Card>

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
                    <th className="px-4 py-3 font-medium w-16 text-center">Qty</th>
                    <th className="px-4 py-3 font-medium w-28 text-right">Rate</th>
                    <th className="px-4 py-3 font-medium w-24 text-right">Discount</th>
                    <th className="px-4 py-3 font-medium w-20 text-center">Tax %</th>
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
                      <td className="px-4 py-3">
                        <Input type="number" min="1" className="h-8 text-center px-1" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))} />
                      </td>
                      <td className="px-4 py-3">
                        <Input type="number" className="h-8 text-right px-2" value={item.rate} onChange={e => updateItem(item.id, 'rate', Number(e.target.value))} />
                      </td>
                      <td className="px-4 py-3">
                        <Input type="number" className="h-8 text-right px-2" value={item.discount} onChange={e => updateItem(item.id, 'discount', Number(e.target.value))} />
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
          <div className="text-gray-400 text-xs">A4 Format</div>
        </div>
        
        {/* Render actual preview inside a scaled container */}
        <div className="flex-1 overflow-auto bg-gray-100 py-8 custom-scrollbar">
          {/* Scaled wrapper to prevent flexbox cutoff */}
          <div className="mx-auto w-[126mm] h-[178.2mm] xl:w-[157.5mm] xl:h-[222.75mm] transition-all">
            {/* A4 Sheet wrapper */}
            <div className="bg-white shadow-md relative w-[210mm] min-h-[297mm] transform origin-top-left scale-[0.6] xl:scale-[0.75]">
            {/* The Letterhead Background Image */}
            <div className="absolute inset-0 z-0 pointer-events-none" style={{
              backgroundImage: 'url(/letterhead.png)',
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              opacity: 1 // Keep solid since we're matching the uploaded letterhead exactly
            }} />

            {/* Content overlay */}
            <div className="relative z-10 p-16 pt-55 pb-37.5">
              {/* Header Data */}
              <div className="flex justify-between items-end mb-8">
                <div className="text-sm">
                  <p className="font-bold text-gray-900 mb-1">Bill To</p>
                  <p className="font-bold text-gray-900">{clientData.name || 'Client Name'}</p>
                  {clientData.company && <p className="text-gray-700">{clientData.company}</p>}
                  <p className="text-gray-700">{clientData.email || 'client@example.com'}</p>
                  {clientData.phone && <p className="text-gray-700">{clientData.phone}</p>}
                  {clientData.address && <p className="text-gray-700">{clientData.address}</p>}
                  {clientData.gst && <p className="text-gray-700 mt-1"><strong>GSTIN:</strong> {clientData.gst}</p>}
                </div>
                <div className="text-right">
                  <h2 className="text-2xl font-bold uppercase tracking-widest text-[#183a6b]">Quotation</h2>
                  <p className="text-sm font-semibold text-gray-900 mb-4"># {quoteData.number}</p>
                  <table className="text-sm text-left ml-auto">
                    <tbody>
                      <tr><td className="py-0.5 pr-4 text-gray-600">Date</td><td className="font-medium">: {quoteData.date}</td></tr>
                      {quoteData.validUntil && <tr><td className="py-0.5 pr-4 text-gray-600">Valid Until</td><td className="font-medium">: {quoteData.validUntil}</td></tr>}
                      <tr><td className="py-0.5 pr-4 text-gray-600">Sales Person</td><td className="font-medium">: {quoteData.preparedBy}</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table */}
              <table className="w-full text-[13px] mb-6 text-left border-collapse">
                <thead className="bg-[#e6f0ff] text-[#183a6b]">
                  <tr>
                    <th className="py-2 px-3 font-semibold w-10 text-center border-b-2 border-blue-200">#</th>
                    <th className="py-2 px-3 font-semibold border-b-2 border-blue-200">SERVICE / ITEM</th>
                    <th className="py-2 px-3 font-semibold border-b-2 border-blue-200">DESCRIPTION</th>
                    <th className="py-2 px-3 font-semibold w-12 text-center border-b-2 border-blue-200">QTY</th>
                    <th className="py-2 px-3 font-semibold w-24 text-right border-b-2 border-blue-200">RATE (₹)</th>
                    <th className="py-2 px-3 font-semibold w-28 text-right border-b-2 border-blue-200">AMOUNT (₹)</th>
                  </tr>
                </thead>
                <tbody className="text-gray-800">
                  {items.map((item, idx) => (
                    <tr key={idx} className="border-b border-gray-200">
                      <td className="py-3 px-3 text-center">{idx + 1}</td>
                      <td className="py-3 px-3 font-medium">{item.service || 'Service Name'}</td>
                      <td className="py-3 px-3 text-gray-600 whitespace-pre-wrap">{item.description}</td>
                      <td className="py-3 px-3 text-center">{item.quantity}</td>
                      <td className="py-3 px-3 text-right">{item.rate.toLocaleString('en-IN')}</td>
                      <td className="py-3 px-3 text-right font-medium">{item.amount.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Calculation area */}
              <div className="flex justify-between items-start mb-12">
                <div className="w-1/2 pt-4">
                </div>
                <div className="w-72">
                  <div className="flex justify-between py-1.5 text-sm">
                    <span className="font-semibold text-gray-800">Sub Total</span>
                    <span className="font-medium text-gray-900">₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  {totalDiscount > 0 && (
                    <div className="flex justify-between py-1.5 text-sm text-red-600">
                      <span>Discount</span>
                      <span className="font-medium">-₹{totalDiscount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-1.5 text-sm border-t border-gray-300 font-bold mt-1 pt-2">
                    <span className="text-gray-900">Taxable Amount</span>
                    <span className="text-gray-900">₹{(subtotal - totalDiscount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                  {totalTax > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-bold text-gray-800 mb-1">Taxes</p>
                      <div className="flex justify-between py-1 text-xs text-gray-600">
                        <span>GST</span>
                        <span>₹{totalTax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  )}
                  <div className="flex justify-between py-3 border-t-2 border-b-2 border-gray-800 text-base font-bold mt-3">
                    <span className="text-gray-900">Grand Total</span>
                    <span className="text-gray-900">₹{grandTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>

              {/* Footer Notes & Signature */}
              <div className="flex justify-between items-end mt-16 text-xs">
                <div className="w-1/2">
                  <p className="font-bold text-gray-900 mb-2">Terms & Conditions</p>
                  <ol className="list-decimal pl-4 space-y-1 text-gray-700">
                    <li>Payment Terms: {quoteData.paymentTerms}</li>
                    <li>This quotation is valid until {quoteData.validUntil || '30 days'}.</li>
                    <li>Final scope subject to detailed requirement analysis.</li>
                  </ol>
                </div>
                <div className="text-center w-48 relative">
                  <div className="mb-12 text-gray-900 font-bold">Authorized Signatory</div>
                  {/* Space for actual signature */}
                  <div className="h-16 w-full"></div>
                  <div className="border-t border-gray-400 pt-2 font-bold text-gray-900">{quoteData.preparedBy}</div>
                  <div className="text-gray-600 mt-0.5">Preet Tech (OPC) Private Limited</div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
