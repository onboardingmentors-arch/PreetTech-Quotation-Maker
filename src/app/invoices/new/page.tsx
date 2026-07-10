"use client";

import React, { useState } from 'react';
import { 
  ChevronRight, 
  ArrowRight,
  RefreshCw,
  Calendar as CalendarIcon,
  Edit,
  Plus,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function CreateInvoicePage() {
  const [activeTab, setActiveTab] = useState('Invoice Preview');

  // Static mock items for UI showcase
  const items = [
    { id: 1, service: 'Website Development', desc: 'Corporate Website (10 Pages)', qty: 1, unit: 'Nos', rate: 45000, discount: 0, tax: 18, amount: 45000 },
    { id: 2, service: 'Hosting (1 Year)', desc: 'Premium Hosting', qty: 1, unit: 'Nos', rate: 8000, discount: 0, tax: 18, amount: 8000 },
    { id: 3, service: 'SSL Certificate', desc: 'Comodo SSL', qty: 1, unit: 'Nos', rate: 2000, discount: 0, tax: 18, amount: 2000 },
    { id: 4, service: 'Domain (1 Year)', desc: '.com Domain', qty: 1, unit: 'Nos', rate: 1200, discount: 0, tax: 18, amount: 1200 },
    { id: 5, service: 'Maintenance (1 Year)', desc: 'Monthly Maintenance', qty: 12, unit: 'Month', rate: 2500, discount: 0, tax: 18, amount: 30000 },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-[#f8fafc]">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto pt-6 pb-30 px-8 custom-scrollbar">
        
        {/* Header */}
        <div className="mb-6 flex justify-between items-start max-w-[1600px] mx-auto">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Create Invoice</h1>
            <div className="text-sm text-gray-500 flex items-center gap-2">
              <span>Dashboard</span>
              <ChevronRight size={14} className="text-gray-400" />
              <span>Invoices</span>
              <ChevronRight size={14} className="text-gray-400" />
              <span className="text-gray-900 font-medium">Create Invoice</span>
            </div>
          </div>
        </div>

        {/* Main Flex: Form vs Live Preview */}
        <div className="flex flex-col xl:flex-row gap-8 items-start max-w-[1600px] mx-auto w-full">
          
          {/* Left Column: Form Controls */}
          <div className="flex-1 space-y-6 min-w-0 w-full">
            
            {/* Stepper */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center justify-between px-8 text-sm font-semibold text-gray-500">
              <div className="flex items-center text-blue-600">
                <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs mr-2">1</span>
                Invoice Details
              </div>
              <div className="flex items-center hover:text-gray-900 cursor-pointer transition-colors">
                <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs mr-2">2</span>
                Items & Services
              </div>
              <div className="flex items-center hover:text-gray-900 cursor-pointer transition-colors">
                <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs mr-2">3</span>
                Payment & Notes
              </div>
              <div className="flex items-center hover:text-gray-900 cursor-pointer transition-colors">
                <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs mr-2">4</span>
                Preview & Send
              </div>
            </div>

            {/* Invoice Top Details Grid */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 grid grid-cols-2 gap-6">
              
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Select Quotation <span className="text-red-500">*</span></label>
                <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white text-gray-900">
                  <option>PT-2026-0156 - ABC Enterprises</option>
                </select>
                <Link href="#" className="text-xs text-blue-600 font-medium hover:underline inline-block mt-1">View Quotation</Link>
              </div>

              <div className="space-y-1.5 relative">
                <label className="text-xs font-semibold text-gray-700">Invoice Number <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Input defaultValue="INV-2026-0021" className="text-sm h-9 border-gray-200 pr-10" />
                  <RefreshCw size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer hover:text-gray-700" />
                </div>
              </div>

              <div className="space-y-1.5 relative">
                <label className="text-xs font-semibold text-gray-700">Invoice Date <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Input defaultValue="16/05/2026" className="text-sm h-9 border-gray-200 pr-10" />
                  <CalendarIcon size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1.5 relative">
                <label className="text-xs font-semibold text-gray-700">Due Date <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Input defaultValue="31/05/2026" className="text-sm h-9 border-gray-200 pr-10" />
                  <CalendarIcon size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Invoice Status</label>
                <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white text-gray-900">
                  <option>Unpaid</option>
                  <option>Paid</option>
                  <option>Overdue</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">PO / Reference (Optional)</label>
                <Input defaultValue="PO-123456" className="text-sm h-9 border-gray-200" />
              </div>

            </div>

            {/* Client Details Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-3 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center text-sm font-semibold text-blue-700">
                  <Users size={16} className="mr-2" /> Client Details
                </div>
                <Button variant="outline" size="sm" className="h-7 text-xs text-blue-600 border-blue-200 hover:bg-blue-50 font-semibold px-3">
                  <Edit size={12} className="mr-1.5" /> Edit
                </Button>
              </div>
              <div className="p-6 grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">ABC Enterprises</h3>
                  <p className="text-sm text-gray-600 mb-1">Mr. Rajesh Gupta</p>
                  <p className="text-xs text-gray-500 mb-4">abc@enterprises.com | +91 9876543210</p>
                  
                  <p className="text-xs text-gray-700 leading-relaxed max-w-50">
                    123 Business Park, Sector 5,<br/>
                    Noida, Uttar Pradesh - 201301, India
                  </p>
                  <p className="text-xs font-semibold text-gray-700 mt-2">GSTIN: 09ABCDE1234F1Z5</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-700 mb-2">Billing Address</h4>
                  <div className="flex items-center text-xs text-gray-600 mb-3">
                    <input type="checkbox" defaultChecked className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-3.5 h-3.5" />
                    Same as client address
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed max-w-50">
                    ABC Enterprises<br/>
                    123 Business Park, Sector 5,<br/>
                    Noida, Uttar Pradesh - 201301, India
                  </p>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-sm">Items from Quotation</h3>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs whitespace-nowrap">
                  <thead className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3 w-10">#</th>
                      <th className="px-3 py-3">SERVICE / ITEM</th>
                      <th className="px-3 py-3">DESCRIPTION</th>
                      <th className="px-3 py-3 text-center">QTY</th>
                      <th className="px-3 py-3 text-center">UNIT</th>
                      <th className="px-3 py-3 text-right">RATE (₹)</th>
                      <th className="px-3 py-3 text-center">DISCOUNT (%)</th>
                      <th className="px-3 py-3 text-center">TAX (%)</th>
                      <th className="px-4 py-3 text-right">AMOUNT (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {items.map((item, idx) => (
                      <tr key={item.id} className="text-gray-700 hover:bg-gray-50/50">
                        <td className="px-4 py-4">{idx + 1}</td>
                        <td className="px-3 py-4 font-medium text-gray-900">{item.service}</td>
                        <td className="px-3 py-4 text-gray-500">{item.desc}</td>
                        <td className="px-3 py-4 text-center">{item.qty}</td>
                        <td className="px-3 py-4 text-center">{item.unit}</td>
                        <td className="px-3 py-4 text-right">{item.rate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                        <td className="px-3 py-4 text-center">{item.discount}</td>
                        <td className="px-3 py-4 text-center">{item.tax}%</td>
                        <td className="px-4 py-4 text-right font-medium">{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 border-t border-gray-100 flex justify-between items-start">
                <Button variant="outline" size="sm" className="h-8 text-xs font-semibold">
                  <Plus size={14} className="mr-1.5" /> Add Item / Service <ChevronRight size={14} className="ml-1 rotate-90" />
                </Button>
                
                <div className="w-75 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">Sub Total</span>
                    <span className="font-semibold text-gray-900">₹86,200.00</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-gray-700">Discount</span>
                    <div className="flex items-center w-28">
                      <Input defaultValue="0" className="h-7 text-right rounded-r-none border-r-0 text-sm" />
                      <span className="h-7 px-2 bg-gray-50 border border-gray-200 rounded-r-md flex items-center text-gray-500 text-xs">%</span>
                    </div>
                    <span className="text-gray-900">₹0.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">Taxable Amount</span>
                    <span className="text-gray-900">₹86,200.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">CGST (9%)</span>
                    <span className="text-gray-900">₹7,758.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-700">SGST (9%)</span>
                    <span className="text-gray-900">₹7,758.00</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-gray-100 pb-2">
                    <span className="font-semibold text-gray-700">Round Off</span>
                    <span className="text-gray-900">₹0.00</span>
                  </div>
                  <div className="flex justify-between text-lg pt-1">
                    <span className="font-bold text-gray-900">Grand Total</span>
                    <span className="font-bold text-gray-900">₹1,01,716.00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Amount in Words */}
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">Amount in Words</label>
              <Input readOnly value="Rupees One Lakh One Thousand Seven Hundred Sixteen Only" className="text-sm bg-gray-50 border-gray-200 text-gray-600 focus-visible:ring-0" />
            </div>

          </div>

          {/* Right Column: Live Preview */}
          <div className="sticky top-0 space-y-4">
            
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button 
                onClick={() => setActiveTab('Invoice Preview')}
                className={cn(
                  "px-6 py-2.5 text-sm font-semibold border-b-2 transition-colors",
                  activeTab === 'Invoice Preview' ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-900"
                )}
              >
                Invoice Preview
              </button>
              <button 
                onClick={() => setActiveTab('Payment Link & QR')}
                className={cn(
                  "px-6 py-2.5 text-sm font-semibold border-b-2 transition-colors",
                  activeTab === 'Payment Link & QR' ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-900"
                )}
              >
                Payment Link & QR
              </button>
            </div>

            {/* A4 Document Preview Wrapper */}
            <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.08)] mx-auto rounded-sm overflow-hidden relative group w-full xl:w-150 h-[163.35000000000002mm] xl:h-[207.9mm] flex flex-col justify-between" 
                 style={{ 
                   transform: 'scale(1)',
                   transformOrigin: 'top center'
                 }}>
              
              {/* Top Banner (Letterhead Header) */}
              <div className="px-8 pt-8 pb-4 border-b-2 border-blue-600 flex justify-between items-center bg-white z-10 relative">
                <div className="flex items-center gap-2">
                  <div className="bg-blue-600 rounded-full w-14 h-14 flex items-center justify-center text-white font-bold text-2xl relative overflow-hidden">
                     <div className="absolute inset-0 bg-white/20"></div>
                     IP
                  </div>
                  <div className="flex flex-col border-l-2 border-gray-900 pl-3">
                    <span className="font-bold text-3xl tracking-wider text-blue-600 leading-none">PREET</span>
                    <span className="text-[10px] tracking-[0.3em] font-medium text-gray-800 leading-none mt-1">TECH</span>
                  </div>
                </div>
                <div className="text-right text-[8px] text-gray-700 leading-tight font-medium">
                  <strong className="text-[10px] text-gray-900 block mb-0.5">PREET TECH (OPC) PRIVATE LIMITED</strong>
                  +91 9756667397 | www.preettech.com<br/>
                  CIN: U62013UT2026OPC021112<br/>
                  3/118 Subhash Nagar, Haldwani, Uttarakhand - 263139, INDIA
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 px-8 py-6 flex flex-col z-10 relative bg-white overflow-hidden text-[9px]">
                
                {/* Meta details */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <strong className="text-[10px] text-gray-900 block mb-1">Bill To</strong>
                    <strong className="text-gray-900 block">ABC Enterprises</strong>
                    Mr. Rajesh Gupta<br/>
                    abc@enterprises.com<br/>
                    +91 9876543210<br/>
                    123 Business Park, Sector 5,<br/>
                    Noida, Uttar Pradesh - 201301<br/>
                    GSTIN: 09ABCDE1234F1Z5
                  </div>
                  <div className="text-right">
                    <h2 className="text-3xl font-bold tracking-widest text-[#183a6b] mb-1">INVOICE</h2>
                    <strong className="text-[11px] block text-gray-900 mb-3"># INV-2026-0021</strong>
                    
                    <table className="ml-auto text-left w-50">
                      <tbody>
                        <tr><td className="py-0.5 text-gray-600">Invoice Date</td><td className="font-semibold text-gray-900">: 16 May 2026</td></tr>
                        <tr><td className="py-0.5 text-gray-600">Due Date</td><td className="font-semibold text-gray-900">: 31 May 2026</td></tr>
                        <tr><td className="py-0.5 text-gray-600">PO / Reference</td><td className="font-semibold text-gray-900">: PO-123456</td></tr>
                        <tr><td className="py-0.5 text-gray-600">Status</td><td className="font-semibold text-gray-900">: Unpaid</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* PDF Table */}
                <table className="w-full text-left mb-6 border border-blue-100">
                  <thead className="bg-[#dbeafe] text-[#1e3a8a] font-bold border-b border-blue-200">
                    <tr>
                      <th className="py-1.5 px-2 w-8 text-center border-r border-blue-100">#</th>
                      <th className="py-1.5 px-2 border-r border-blue-100">SERVICE / ITEM</th>
                      <th className="py-1.5 px-2 text-center border-r border-blue-100 w-12">QTY</th>
                      <th className="py-1.5 px-2 text-center border-r border-blue-100 w-12">UNIT</th>
                      <th className="py-1.5 px-2 text-right border-r border-blue-100 w-20">RATE (₹)</th>
                      <th className="py-1.5 px-2 text-right w-24">AMOUNT (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50 text-gray-800">
                    {items.map((item, idx) => (
                      <tr key={item.id}>
                        <td className="py-1.5 px-2 text-center border-r border-blue-50">{idx + 1}</td>
                        <td className="py-1.5 px-2 border-r border-blue-50 font-semibold">{item.service}</td>
                        <td className="py-1.5 px-2 text-center border-r border-blue-50">{item.qty}</td>
                        <td className="py-1.5 px-2 text-center border-r border-blue-50">{item.unit}</td>
                        <td className="py-1.5 px-2 text-right border-r border-blue-50">{item.rate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                        <td className="py-1.5 px-2 text-right font-semibold">{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* PDF Totals */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-[60%] pr-8">
                    <strong className="block text-gray-900 mb-0.5">Amount in Words</strong>
                    <p className="text-gray-700 italic">Rupees One Lakh One Thousand Seven Hundred Sixteen Only</p>
                  </div>
                  <div className="w-[40%]">
                    <table className="w-full text-right font-medium text-gray-800">
                      <tbody>
                        <tr><td className="py-0.5 pr-4 text-gray-900 font-bold">Sub Total</td><td className="py-0.5 text-gray-900 font-bold">₹86,200.00</td></tr>
                        <tr><td className="py-0.5 pr-4">CGST (9%)</td><td className="py-0.5">₹7,758.00</td></tr>
                        <tr><td className="py-0.5 pr-4">SGST (9%)</td><td className="py-0.5">₹7,758.00</td></tr>
                        <tr><td className="py-0.5 pr-4">Round Off</td><td className="py-0.5">₹0.00</td></tr>
                        <tr className="border-t border-gray-300"><td className="py-1.5 pr-4 text-[12px] font-bold text-gray-900 mt-1 block">Grand Total</td><td className="py-1.5 text-[12px] font-bold text-gray-900">₹1,01,716.00</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* PDF Footer Row (QR and Terms) */}
                <div className="flex justify-between items-end mt-auto">
                  <div className="w-1/3">
                    <strong className="block text-gray-900 mb-1 text-[10px]">Payment via UPI</strong>
                    <p className="text-gray-600 mb-1">Scan QR code or pay using UPI ID</p>
                    <strong className="text-gray-900 text-[11px]">preettech@okicici</strong>
                  </div>
                  
                  <div className="w-1/3 flex flex-col items-center">
                     <strong className="block text-gray-900 mb-1 text-[10px]">Scan & Pay</strong>
                     {/* QR Simulation */}
                     <div className="w-17.5 h-17.5 bg-white border border-gray-200 p-1 flex items-center justify-center">
                       <svg width="100%" height="100%" viewBox="0 0 100 100">
                         {/* Random SVG rects to simulate QR */}
                         <rect x="10" y="10" width="20" height="20" fill="#000" />
                         <rect x="15" y="15" width="10" height="10" fill="#fff" />
                         <rect x="70" y="10" width="20" height="20" fill="#000" />
                         <rect x="75" y="15" width="10" height="10" fill="#fff" />
                         <rect x="10" y="70" width="20" height="20" fill="#000" />
                         <rect x="15" y="75" width="10" height="10" fill="#fff" />
                         <rect x="40" y="10" width="20" height="10" fill="#000" />
                         <rect x="45" y="30" width="10" height="20" fill="#000" />
                         <rect x="10" y="40" width="25" height="15" fill="#000" />
                         <rect x="70" y="40" width="20" height="10" fill="#000" />
                         <rect x="45" y="65" width="15" height="25" fill="#000" />
                         <rect x="70" y="70" width="20" height="20" fill="#000" />
                       </svg>
                     </div>
                  </div>

                  <div className="w-1/3 flex justify-end">
                     <div className="text-center relative">
                        {/* Stamp simulated */}
                        <div className="absolute -right-2.5 -top-6.25 w-16 h-16 rounded-full border border-purple-800 flex items-center justify-center p-0.5 opacity-60">
                           <div className="w-full h-full rounded-full border border-purple-800 flex items-center justify-center text-center p-1 relative">
                             <span className="text-purple-800 font-bold text-[10px]">PT</span>
                           </div>
                        </div>
                        <strong className="block text-gray-900 mb-2">Authorized Signatory</strong>
                        <div className="text-2xl text-blue-900/80 -rotate-6 h-6 mb-1 ml-4" style={{ fontFamily: 'cursive' }}>Aman</div>
                        <span className="text-gray-900 font-bold block">Aman Mishra</span>
                        <span className="text-gray-500">Director</span>
                     </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-gray-200 pt-3">
                    <strong className="block text-gray-900 mb-1">Terms & Conditions</strong>
                    <ol className="list-decimal pl-3 text-gray-600 space-y-0.5">
                      <li>Payment is due by the above mentioned due date.</li>
                      <li>Late payment may attract additional charges.</li>
                      <li>All disputes are subject to Haldwani jurisdiction.</li>
                    </ol>
                </div>

              </div>

              {/* Bottom Decorative Wave (Simulated) */}
              <div className="h-10 bg-blue-600 rounded-b-sm relative z-0 mt-auto">
                 <div className="absolute -top-5 left-0 w-full h-7.5 bg-blue-600 rounded-[50%_50%_0_0/100%_100%_0_0]"></div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 right-0 left-64 h-16 bg-white border-t border-gray-200 px-8 flex items-center justify-between z-40 shadow-[0_-4px_6px_-1px_rgb(0,0,0,0.05)]">
        <Button variant="outline" className="font-semibold text-gray-600 border-gray-300">
          Cancel
        </Button>
        <div className="flex gap-4">
          <Button variant="outline" className="font-semibold text-blue-600 border-blue-200 hover:bg-blue-50">
            Save as Draft
          </Button>
          <Button variant="outline" className="font-semibold text-blue-600 border-blue-200 hover:bg-blue-50">
            Preview Invoice
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 font-bold shadow-md shadow-blue-500/20">
            Generate Invoice & Get Payment Link <ArrowRight size={16} className="ml-2" />
          </Button>
        </div>
      </div>

    </div>
  );
}
