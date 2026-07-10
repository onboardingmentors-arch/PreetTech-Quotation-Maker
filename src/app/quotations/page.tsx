"use client";

import React, { useState } from 'react';
import { 
  Search, ChevronDown, Eye, Copy, Download, Trash2, 
  ChevronLeft, ChevronRight, Maximize, Printer, CheckCircle, 
  Hourglass, FileText, IndianRupee
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import Link from 'next/link';

// Dummy data
const quotationsList = [
  { id: 'PT-2026-0156', client: 'ABC Enterprises', email: 'abc@enterprises.com', date: '16 May 2026', validUntil: '31 May 2026', amount: '1,25,000', status: 'Sent' },
  { id: 'PT-2026-0155', client: 'Tech Solutions Ltd.', email: 'info@techsolutions.com', date: '15 May 2026', validUntil: '30 May 2026', amount: '85,500', status: 'Draft' },
  { id: 'PT-2026-0154', client: 'Global Infotech', email: 'contact@globalinfotech.com', date: '14 May 2026', validUntil: '29 May 2026', amount: '2,45,000', status: 'Accepted' },
  { id: 'PT-2026-0153', client: 'Creative Studios', email: 'hello@creativestudios.com', date: '14 May 2026', validUntil: '29 May 2026', amount: '65,000', status: 'Pending' },
  { id: 'PT-2026-0152', client: 'Digital World Pvt. Ltd.', email: 'sales@digitalworld.com', date: '13 May 2026', validUntil: '28 May 2026', amount: '1,95,000', status: 'Rejected' },
  { id: 'PT-2026-0151', client: 'NextGen Technologies', email: 'info@nextgen.com', date: '12 May 2026', validUntil: '27 May 2026', amount: '78,000', status: 'Sent' },
  { id: 'PT-2026-0150', client: 'Softline Systems', email: 'contact@softlines.com', date: '11 May 2026', validUntil: '26 May 2026', amount: '55,000', status: 'Draft' },
  { id: 'PT-2026-0149', client: 'Bright Future Pvt. Ltd.', email: 'info@brightfuture.com', date: '10 May 2026', validUntil: '25 May 2026', amount: '1,12,000', status: 'Accepted' },
  { id: 'PT-2026-0148', client: 'Innovative Minds', email: 'hello@innovativeminds.com', date: '09 May 2026', validUntil: '24 May 2026', amount: '92,500', status: 'Pending' },
  { id: 'PT-2026-0147', client: 'Alpha Solutions', email: 'info@alphasolutions.com', date: '08 May 2026', validUntil: '23 May 2026', amount: '1,05,000', status: 'Sent' },
];

const getStatusColor = (status: string) => {
  switch(status) {
    case 'Sent': return 'bg-blue-50 text-blue-600 border-blue-200';
    case 'Draft': return 'bg-gray-100 text-gray-700 border-gray-200';
    case 'Accepted': return 'bg-green-50 text-green-600 border-green-200';
    case 'Pending': return 'bg-orange-50 text-orange-600 border-orange-200';
    case 'Rejected': return 'bg-red-50 text-red-600 border-red-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export default function AllQuotationsPage() {
  const [selectedQuote, setSelectedQuote] = useState(quotationsList[0].id);

  return (
    <div className="max-w-[1600px] mx-auto h-[calc(100vh-100px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Quotations</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="hover:text-blue-600 cursor-pointer">Dashboard</span>
            <span>{'>'}</span>
            <span className="hover:text-blue-600 cursor-pointer">Quotations</span>
            <span>{'>'}</span>
            <span className="text-blue-600 font-medium">All Quotations</span>
          </div>
        </div>
        <Link href="/quotations/new">
          <Button className="bg-blue-600 hover:bg-blue-700 font-medium h-10 px-6">
            + Create New Quotation
          </Button>
        </Link>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* LEFT COLUMN: List & Filters */}
        <div className="flex-1 flex flex-col min-w-0 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          
          {/* Filters Row */}
          <div className="p-4 border-b border-gray-100 flex items-center gap-3 shrink-0 flex-wrap">
            <div className="relative flex-1 min-w-62.5">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <Input 
                placeholder="Search by quote no., client, email, phone..." 
                className="pl-9 h-10 border-gray-200 text-sm"
              />
            </div>
            
            <Button variant="outline" className="h-10 border-gray-200 text-gray-600 font-normal">
              Status <ChevronDown size={14} className="ml-2 text-gray-400" />
            </Button>
            
            <Button variant="outline" className="h-10 border-gray-200 text-gray-600 font-normal">
              Date Range <ChevronDown size={14} className="ml-2 text-gray-400" />
            </Button>
            
            <Button variant="outline" className="h-10 border-gray-200 text-gray-600 font-normal">
              More Filters <ChevronDown size={14} className="ml-2 text-gray-400" />
            </Button>
            
            <Button variant="ghost" className="h-10 text-gray-500 font-normal hover:text-gray-900">
              Reset
            </Button>
          </div>

          {/* Table Container */}
          <div className="flex-1 overflow-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50/50 sticky top-0 z-10 shadow-sm shadow-gray-100">
                <tr>
                  <th className="px-4 py-3 font-medium w-12"><Checkbox /></th>
                  <th className="px-4 py-3 font-medium">Quote No.</th>
                  <th className="px-4 py-3 font-medium">Client</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Valid Until</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {quotationsList.map((quote) => (
                  <tr 
                    key={quote.id} 
                    className={`hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedQuote === quote.id ? 'bg-blue-50/80' : ''}`}
                    onClick={() => setSelectedQuote(quote.id)}
                  >
                    <td className="px-4 py-3" onClick={e => e.stopPropagation()}><Checkbox /></td>
                    <td className="px-4 py-3 font-medium text-blue-600">{quote.id}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{quote.client}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{quote.email}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{quote.date}</td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{quote.validUntil}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900">₹{quote.amount}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border ${getStatusColor(quote.status)}`}>
                        {quote.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5" onClick={e => e.stopPropagation()}>
                        <button className="w-8 h-8 rounded text-gray-400 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors">
                          <Eye size={16} />
                        </button>
                        <button className="w-8 h-8 rounded text-gray-400 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors">
                          <Copy size={16} />
                        </button>
                        <button className="w-8 h-8 rounded text-gray-400 hover:text-blue-600 hover:bg-blue-50 flex items-center justify-center transition-colors">
                          <Download size={16} />
                        </button>
                        <button className="w-8 h-8 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-4 border-t border-gray-100 flex items-center justify-between shrink-0 bg-white">
            <span className="text-sm text-gray-500">Showing 1 to 10 of 156 entries</span>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200"><ChevronLeft size={16} /></Button>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-blue-600 bg-blue-600 text-white hover:bg-blue-700 hover:text-white">1</Button>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200 text-gray-600 hover:bg-gray-50">2</Button>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200 text-gray-600 hover:bg-gray-50">3</Button>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200 text-gray-600 hover:bg-gray-50">4</Button>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200 text-gray-600 hover:bg-gray-50">5</Button>
              <span className="px-2 text-gray-400">...</span>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200 text-gray-600 hover:bg-gray-50">16</Button>
              <Button variant="outline" size="sm" className="w-8 h-8 p-0 border-gray-200"><ChevronRight size={16} /></Button>
            </div>
          </div>
          
          {/* Bottom Stats Row */}
          <div className="p-4 border-t border-gray-100 bg-gray-50/30 shrink-0">
             <div className="grid grid-cols-4 gap-4">
                <MiniStatCard 
                  title="Total Quotations" 
                  value="156" 
                  trend="+ 18.6%" 
                  isUp={true} 
                  icon={<FileText size={16} className="text-blue-600" />} 
                  iconBg="bg-blue-100" 
                />
                <MiniStatCard 
                  title="Total Revenue" 
                  value="₹12,45,780" 
                  trend="+ 22.4%" 
                  isUp={true} 
                  icon={<IndianRupee size={16} className="text-green-600" />} 
                  iconBg="bg-green-100" 
                />
                <MiniStatCard 
                  title="Accepted Quotes" 
                  value="98" 
                  trend="+ 12.8%" 
                  isUp={true} 
                  icon={<CheckCircle size={16} className="text-orange-500" />} 
                  iconBg="bg-orange-100" 
                />
                <MiniStatCard 
                  title="Pending Quotes" 
                  value="42" 
                  trend="- 8.3%" 
                  isUp={false} 
                  icon={<Hourglass size={16} className="text-red-500" />} 
                  iconBg="bg-red-100" 
                />
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Preview Panel */}
        <div className="w-125 xl:w-150 shrink-0 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
          {/* Preview Header */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">Quotation Preview</h3>
                <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-1.5 py-0.5 rounded">A4</span>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                <span className="text-xs text-green-600 font-medium">Live A4 Preview</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-9 border-gray-200 text-gray-700 hover:bg-gray-50">
                <Printer size={14} className="mr-2" /> Print View
              </Button>
              <Button size="sm" className="h-9 bg-blue-600 hover:bg-blue-700">
                <Download size={14} className="mr-2" /> Download PDF
              </Button>
              <Button variant="outline" size="sm" className="h-9 w-9 p-0 border-gray-200 text-gray-500 hover:bg-gray-50">
                <Maximize size={14} />
              </Button>
            </div>
          </div>

          {/* PDF Visual Container */}
          <div className="flex-1 overflow-auto bg-gray-100 py-6 custom-scrollbar">
            {/* Scaled wrapper to prevent flexbox cutoff */}
            <div className="mx-auto w-[calc(210mm*0.55)] h-[163.35000000000002mm] xl:w-[147mm] xl:h-[207.89999999999998mm] transition-all">
              {/* Scaled down A4 Page */}
              <div className="bg-white shadow-md relative w-[210mm] min-h-[297mm] transform origin-top-left scale-[0.55] xl:scale-[0.70]">
              
              {/* Background Image */}
              <div className="absolute inset-0 z-0 pointer-events-none" style={{
                backgroundImage: 'url(/letterhead.png)',
                backgroundSize: '100% 100%',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }} />

              {/* Content overlay */}
              <div className="relative z-10 p-16 pt-55 pb-37.5">
                {/* Header Data */}
                <div className="flex justify-between items-end mb-8">
                  <div className="text-sm">
                    <p className="font-bold text-gray-900 mb-1">Bill To</p>
                    <p className="font-bold text-gray-900">ABC Enterprises</p>
                    <p className="text-gray-700">Mr. Rajesh Gupta</p>
                    <p className="text-gray-700">abc@enterprises.com</p>
                    <p className="text-gray-700">+91 9876543210</p>
                    <p className="text-gray-700">123 Business Park, Sector 5,</p>
                    <p className="text-gray-700">Noida, Uttar Pradesh - 201301</p>
                  </div>
                  <div className="text-right">
                    <h2 className="text-2xl font-bold uppercase tracking-widest text-[#183a6b]">Quotation</h2>
                    <p className="text-sm font-semibold text-gray-900 mb-4"># {selectedQuote}</p>
                    <table className="text-sm text-left ml-auto">
                      <tbody>
                        <tr><td className="py-0.5 pr-4 text-gray-600">Date</td><td className="font-medium">: 16 May 2026</td></tr>
                        <tr><td className="py-0.5 pr-4 text-gray-600">Valid Until</td><td className="font-medium">: 31 May 2026</td></tr>
                        <tr><td className="py-0.5 pr-4 text-gray-600">Reference</td><td className="font-medium">: Email Discussion</td></tr>
                        <tr><td className="py-0.5 pr-4 text-gray-600">Sales Person</td><td className="font-medium">: Aman Mishra</td></tr>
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
                      <th className="py-2 px-3 font-semibold w-16 text-center border-b-2 border-blue-200">UNIT</th>
                      <th className="py-2 px-3 font-semibold w-24 text-right border-b-2 border-blue-200">RATE (₹)</th>
                      <th className="py-2 px-3 font-semibold w-28 text-right border-b-2 border-blue-200">AMOUNT (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-800">
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-3 text-center">1</td>
                      <td className="py-3 px-3 font-medium">Website Development</td>
                      <td className="py-3 px-3 text-gray-600">Corporate Website (10 Pages)</td>
                      <td className="py-3 px-3 text-center">1</td>
                      <td className="py-3 px-3 text-center text-gray-600">Nos</td>
                      <td className="py-3 px-3 text-right">45,000.00</td>
                      <td className="py-3 px-3 text-right font-medium">45,000.00</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-3 text-center">2</td>
                      <td className="py-3 px-3 font-medium">Hosting (1 Year)</td>
                      <td className="py-3 px-3 text-gray-600">Premium Hosting</td>
                      <td className="py-3 px-3 text-center">1</td>
                      <td className="py-3 px-3 text-center text-gray-600">Nos</td>
                      <td className="py-3 px-3 text-right">8,000.00</td>
                      <td className="py-3 px-3 text-right font-medium">8,000.00</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-3 text-center">3</td>
                      <td className="py-3 px-3 font-medium">SSL Certificate</td>
                      <td className="py-3 px-3 text-gray-600">Comodo SSL</td>
                      <td className="py-3 px-3 text-center">1</td>
                      <td className="py-3 px-3 text-center text-gray-600">Nos</td>
                      <td className="py-3 px-3 text-right">2,000.00</td>
                      <td className="py-3 px-3 text-right font-medium">2,000.00</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-3 text-center">4</td>
                      <td className="py-3 px-3 font-medium">Domain (1 Year)</td>
                      <td className="py-3 px-3 text-gray-600">.com Domain</td>
                      <td className="py-3 px-3 text-center">1</td>
                      <td className="py-3 px-3 text-center text-gray-600">Nos</td>
                      <td className="py-3 px-3 text-right">1,200.00</td>
                      <td className="py-3 px-3 text-right font-medium">1,200.00</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-3 text-center">5</td>
                      <td className="py-3 px-3 font-medium">Maintenance (1 Year)</td>
                      <td className="py-3 px-3 text-gray-600">Monthly Maintenance</td>
                      <td className="py-3 px-3 text-center">12</td>
                      <td className="py-3 px-3 text-center text-gray-600">Month</td>
                      <td className="py-3 px-3 text-right">2,500.00</td>
                      <td className="py-3 px-3 text-right font-medium">30,000.00</td>
                    </tr>
                  </tbody>
                </table>

                {/* Calculation area */}
                <div className="flex justify-between items-start mb-12">
                  <div className="w-1/2 pt-4">
                    <p className="font-bold text-gray-900 text-sm mb-1">Amount In Words</p>
                    <p className="text-xs text-gray-700 italic">Rupees Ninety Six Thousand Six Hundred Thirty and Twenty Paise Only</p>
                  </div>
                  <div className="w-72">
                    <div className="flex justify-between py-1.5 text-sm">
                      <span className="font-semibold text-gray-800">Sub Total</span>
                      <span className="font-medium text-gray-900">₹86,200.00</span>
                    </div>
                    <div className="flex justify-between py-1.5 text-sm text-red-600">
                      <span>Discount (5%)</span>
                      <span className="font-medium">-₹4,310.00</span>
                    </div>
                    <div className="flex justify-between py-1.5 text-sm border-t border-gray-300 font-bold mt-1 pt-2">
                      <span className="text-gray-900">Taxable Amount</span>
                      <span className="text-gray-900">₹81,890.00</span>
                    </div>
                    <div className="mt-3">
                      <p className="text-xs font-bold text-gray-800 mb-1">Taxes</p>
                      <div className="flex justify-between py-1 text-xs text-gray-600">
                        <span>CGST (9%)</span>
                        <span>₹7,370.10</span>
                      </div>
                      <div className="flex justify-between py-1 text-xs text-gray-600">
                        <span>SGST (9%)</span>
                        <span>₹7,370.10</span>
                      </div>
                    </div>
                    <div className="flex justify-between py-3 border-t-2 border-b-2 border-gray-800 text-base font-bold mt-3">
                      <span className="text-gray-900">Grand Total</span>
                      <span className="text-gray-900">₹96,630.20</span>
                    </div>
                  </div>
                </div>

                {/* Footer Notes & Signature */}
                <div className="flex justify-between items-end mt-16 text-xs">
                  <div className="w-1/2">
                    <p className="font-bold text-gray-900 mb-2">Terms & Conditions</p>
                    <ol className="list-decimal pl-4 space-y-1 text-gray-700">
                      <li>This quotation is valid until the above-mentioned date.</li>
                      <li>50% advance payment required before project initiation.</li>
                      <li>Remaining payment after project completion.</li>
                      <li>Taxes are applicable as per government norms.</li>
                      <li>Any additional work will be charged extra.</li>
                    </ol>
                  </div>
                  <div className="text-center w-48 relative">
                    <div className="mb-12 text-gray-900 font-bold">Authorized Signatory</div>
                    {/* Space for actual signature */}
                    <div className="h-16 w-full"></div>
                    <div className="border-t border-gray-400 pt-2 font-bold text-gray-900">Aman Mishra</div>
                    <div className="text-gray-600 mt-0.5">Director</div>
                  </div>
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

// Mini Stat Card Component
function MiniStatCard({ title, value, trend, isUp, icon, iconBg }: { title: string, value: string, trend: string, isUp: boolean, icon: React.ReactNode, iconBg: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm flex flex-col justify-between h-full">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        <p className="text-xs font-semibold text-gray-500">{title}</p>
      </div>
      <div>
        <h4 className="text-xl font-bold text-gray-900 leading-none mb-2">{value}</h4>
        <div className="flex items-center text-[10px]">
          <span className={`font-bold ${isUp ? 'text-green-500' : 'text-red-500'}`}>{trend}</span>
          <span className="text-gray-400 ml-1">this month</span>
        </div>
      </div>
    </div>
  );
}
