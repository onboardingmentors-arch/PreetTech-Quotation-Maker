"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Users, Building2, TrendingUp, Filter, Download, 
  Search, Eye, Edit, Trash2, ChevronLeft, ChevronRight,
  X, UploadCloud, FileText, MapPin, PlusSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

// Mock Data
interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  quotes: number;
  revenue: number;
  status: string;
  avatar: string;
  img?: string;
}

// Mock Data
const chartData = [
  { name: 'Jan', value: 0 },
  { name: 'Feb', value: 50000 },
  { name: 'Mar', value: 45000 },
  { name: 'Apr', value: 120000 },
  { name: 'May', value: 250000 },
  { name: 'Jun', value: 200000 },
];

const mockClients = [
  { id: 1, name: 'ABC Enterprises', email: 'abc@enterprises.com', phone: '+91 9876543210', company: 'ABC Enterprises', city: 'Noida', quotes: 12, revenue: 845000, status: 'Active', avatar: 'AE' },
  { id: 2, name: 'Tech Solutions Ltd.', email: 'info@techsolutions.com', phone: '+91 9012345678', company: 'Tech Solutions Ltd.', city: 'Delhi', quotes: 8, revenue: 565600, status: 'Active', avatar: 'TS' },
  { id: 3, name: 'Global Infotech', email: 'contact@globalinfotech.com', phone: '+91 9870011223', company: 'Global Infotech', city: 'Gurgaon', quotes: 15, revenue: 1245000, status: 'Active', avatar: 'GI', img: 'https://i.pravatar.cc/150?img=11' },
  { id: 4, name: 'Creative Studios', email: 'hello@creativestudios.com', phone: '+91 9654321098', company: 'Creative Studios', city: 'Mumbai', quotes: 6, revenue: 235000, status: 'Inactive', avatar: 'CS', img: 'https://i.pravatar.cc/150?img=12' },
  { id: 5, name: 'Digital World Pvt. Ltd.', email: 'sales@digitalworld.com', phone: '+91 9938877665', company: 'Digital World Pvt. Ltd.', city: 'Bangalore', quotes: 10, revenue: 675600, status: 'Active', avatar: 'DW', img: 'https://i.pravatar.cc/150?img=13' },
  { id: 6, name: 'NextGen Technologies', email: 'info@nextgen.com', phone: '+91 9038888888', company: 'NextGen Technologies', city: 'Pune', quotes: 5, revenue: 210000, status: 'Prospect', avatar: 'NT', img: 'https://i.pravatar.cc/150?img=14' },
  { id: 7, name: 'Softline Systems', email: 'contact@softline.com', phone: '+91 9123456780', company: 'Softline Systems', city: 'Chennai', quotes: 7, revenue: 320000, status: 'Active', avatar: 'SS' },
  { id: 8, name: 'Bright Future Pvt. Ltd.', email: 'info@brightfuture.com', phone: '+91 9988776655', company: 'Bright Future Pvt. Ltd.', city: 'Kolkata', quotes: 9, revenue: 450400, status: 'Active', avatar: 'BF' },
];

const mockQuotes = [
  { no: 'PT-2026-0156', date: '16 May 2026', amount: 125000, status: 'Sent' },
  { no: 'PT-2026-0142', date: '05 May 2026', amount: 85500, status: 'Accepted' },
  { no: 'PT-2026-0128', date: '22 Apr 2026', amount: 65000, status: 'Accepted' },
  { no: 'PT-2026-0109', date: '10 Apr 2026', amount: 145000, status: 'Sent' },
  { no: 'PT-2026-0098', date: '02 Apr 2026', amount: 95000, status: 'Pending' },
];

export default function ClientsPage() {
  const [selectedClient, setSelectedClient] = useState<Client | null>(mockClients[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'basic' | 'additional'>('basic');
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="max-w-[1600px] mx-auto min-h-screen pb-10">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Clients</h1>
        <div className="text-sm text-gray-500 flex items-center gap-2">
          <span>Dashboard</span>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-blue-600 font-medium">Clients</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Clients</p>
            <div className="flex items-end gap-2">
              <h3 className="text-2xl font-bold text-gray-900 leading-none">128</h3>
              <span className="text-[10px] font-bold text-green-500 flex items-center mb-0.5">
                <TrendingUp size={12} className="mr-0.5" /> 18.4% <span className="text-gray-400 ml-1 font-normal">this month</span>
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Revenue</p>
            <div className="flex items-end gap-2">
              <h3 className="text-2xl font-bold text-gray-900 leading-none">₹48,75,600</h3>
              <span className="text-[10px] font-bold text-green-500 flex items-center mb-0.5">
                <TrendingUp size={12} className="mr-0.5" /> 22.7% <span className="text-gray-400 ml-1 font-normal">this month</span>
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Quotations</p>
            <div className="flex items-end gap-2">
              <h3 className="text-2xl font-bold text-gray-900 leading-none">156</h3>
              <span className="text-[10px] font-bold text-green-500 flex items-center mb-0.5">
                <TrendingUp size={12} className="mr-0.5" /> 16.2% <span className="text-gray-400 ml-1 font-normal">this month</span>
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Active Clients</p>
            <div className="flex items-end gap-2">
              <h3 className="text-2xl font-bold text-gray-900 leading-none">98</h3>
              <span className="text-[10px] font-bold text-orange-500 flex items-center mb-0.5">
                <TrendingUp size={12} className="mr-0.5 transform rotate-180" /> 14.8% <span className="text-gray-400 ml-1 font-normal">this month</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="flex items-start gap-4 h-[calc(100vh-240px)]">
        
        {/* Left Pane: Client List */}
        <div className={cn("bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full transition-all duration-300", isDrawerOpen ? "w-[50%]" : "flex-1")}>
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 text-lg">Client List</h2>
            {!isDrawerOpen && (
              <Button onClick={() => setIsDrawerOpen(true)} size="sm" className="bg-blue-600 hover:bg-blue-700 h-8">
                <PlusSquare size={14} className="mr-2" /> Add Client
              </Button>
            )}
          </div>
          
          <div className="p-4 border-b border-gray-100 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-50">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <Input placeholder="Search client name, email, phone, company..." className="pl-9 h-9 text-sm bg-gray-50/50" />
            </div>
            <Button variant="outline" size="sm" className="h-9 text-gray-600">
              <Filter size={14} className="mr-2" /> Filter
            </Button>
            <Button variant="outline" size="sm" className="h-9 text-gray-600">
              <Download size={14} className="mr-2" /> Export
            </Button>
          </div>

          <div className="px-4 pt-3 flex gap-2 overflow-x-auto custom-scrollbar border-b border-gray-100">
            {['All Clients (128)', 'Active (98)', 'Inactive (30)', 'Prospects (12)'].map((tab, i) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(i === 0 ? 'all' : tab.toLowerCase().split(' ')[0])}
                className={cn(
                  "px-4 py-2 text-xs font-semibold rounded-t-lg border-b-2 whitespace-nowrap transition-colors",
                  activeTab === (i === 0 ? 'all' : tab.toLowerCase().split(' ')[0])
                    ? "border-blue-600 text-blue-600 bg-blue-50/50" 
                    : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-auto custom-scrollbar">
            <table className="w-full text-sm text-left">
              <thead className="text-[10px] text-gray-500 uppercase font-bold sticky top-0 bg-white border-b border-gray-100 shadow-sm z-10">
                <tr>
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3 text-center">Total Quotes</th>
                  <th className="px-4 py-3 text-right">Revenue</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {mockClients.map((client) => (
                  <tr 
                    key={client.id} 
                    onClick={() => setSelectedClient(client)}
                    className={cn(
                      "hover:bg-blue-50/30 cursor-pointer transition-colors group",
                      selectedClient?.id === client.id ? "bg-blue-50/50" : ""
                    )}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0", 
                          client.img ? "" : "bg-blue-600"
                        )}>
                          {client.img ? (
                            <Image src={client.img} alt={client.name} width={150} height={150} className="w-full h-full rounded-full object-cover" />
                          ) : (
                            client.avatar
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 text-xs truncate group-hover:text-blue-600 transition-colors">{client.name}</p>
                          <p className="text-[10px] text-gray-500 truncate">{client.email}</p>
                          <p className="text-[10px] text-gray-400 truncate">{client.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-700 text-xs">{client.company}</td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{client.city}</td>
                    <td className="px-4 py-3 text-center font-medium text-gray-900 text-xs">{client.quotes}</td>
                    <td className="px-4 py-3 text-right font-semibold text-gray-900 text-xs">₹{(client.revenue/100000).toFixed(2)},000</td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold", 
                        client.status === 'Active' ? 'bg-green-100 text-green-700' :
                        client.status === 'Inactive' ? 'bg-gray-100 text-gray-600' :
                        'bg-orange-100 text-orange-700'
                      )}>
                        {client.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-900"><Eye size={14} /></button>
                        <button className="p-1 hover:bg-blue-100 rounded text-blue-500 hover:text-blue-700"><Edit size={14} /></button>
                        <button className="p-1 hover:bg-red-100 rounded text-red-500 hover:text-red-700"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-3 border-t border-gray-100 flex items-center justify-between bg-gray-50 rounded-b-xl text-xs text-gray-500">
            <span>Showing 1 to 10 of 128 entries</span>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" className="w-7 h-7 p-0" disabled><ChevronLeft size={14} /></Button>
              <Button variant="default" size="sm" className="w-7 h-7 p-0 bg-blue-600 text-white">1</Button>
              <Button variant="outline" size="sm" className="w-7 h-7 p-0">2</Button>
              <Button variant="outline" size="sm" className="w-7 h-7 p-0">3</Button>
              <Button variant="outline" size="sm" className="w-7 h-7 p-0">4</Button>
              <Button variant="outline" size="sm" className="w-7 h-7 p-0">5</Button>
              <span className="px-1 flex items-end">...</span>
              <Button variant="outline" size="sm" className="w-7 h-7 p-0">13</Button>
              <Button variant="outline" size="sm" className="w-7 h-7 p-0"><ChevronRight size={14} /></Button>
            </div>
          </div>
        </div>

        {/* Middle/Right Pane: Client Details (If drawer closed) or Details only */}
        {selectedClient && (
          <div className={cn("bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col h-full shrink-0 transition-all duration-300", 
            isDrawerOpen ? "hidden" : "w-[30%]"
          )}>
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <button className="text-gray-500 hover:text-gray-900 text-xs font-semibold flex items-center">
                <ChevronLeft size={14} className="mr-1" /> Back to list
              </button>
              <Button onClick={() => setIsDrawerOpen(true)} size="sm" className="bg-blue-600 hover:bg-blue-700 h-8">
                <Edit size={12} className="mr-2" /> Edit Client
              </Button>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar p-5 space-y-6">
              
              {/* Header Info */}
              <div className="flex gap-4 items-start">
                <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl shrink-0">
                  {selectedClient.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-lg font-bold text-gray-900 leading-none">{selectedClient.name}</h2>
                    <span className="bg-green-100 text-green-700 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">{selectedClient.status}</span>
                  </div>
                  <p className="text-xs text-gray-600">{selectedClient.email}</p>
                  <p className="text-xs text-gray-500">{selectedClient.phone}</p>
                </div>
              </div>

              {/* Address / GST */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={14} className="text-gray-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600 leading-relaxed">
                    123 Business Park, Sector 5,<br/>
                    Noida, Uttar Pradesh - 201301, India
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span className="font-semibold text-gray-400">GSTIN:</span>
                  09ABCDE1234F1Z5
                </div>
              </div>

              {/* Summary Stats */}
              <div>
                <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">Client Summary</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100/50 text-center">
                    <p className="text-[10px] text-gray-500 font-medium mb-1">Total Quotations</p>
                    <p className="text-lg font-bold text-gray-900">{selectedClient.quotes}</p>
                  </div>
                  <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100/50 text-center">
                    <p className="text-[10px] text-gray-500 font-medium mb-1">Total Revenue</p>
                    <p className="text-lg font-bold text-gray-900">₹{(selectedClient.revenue/100000).toFixed(2)},000</p>
                  </div>
                  <div className="bg-red-50/50 p-3 rounded-lg border border-red-100/50 text-center">
                    <p className="text-[10px] text-gray-500 font-medium mb-1">Pending Amount</p>
                    <p className="text-lg font-bold text-red-600">₹1,25,000</p>
                  </div>
                </div>
              </div>

              {/* Previous Quotes */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Previous Quotations</h3>
                  <button className="text-xs text-blue-600 font-semibold hover:underline">View All</button>
                </div>
                <div className="border border-gray-100 rounded-lg overflow-hidden">
                  <table className="w-full text-[10px] text-left">
                    <thead className="bg-gray-50 text-gray-500 font-bold uppercase">
                      <tr>
                        <th className="px-3 py-2">Quote No.</th>
                        <th className="px-3 py-2">Date</th>
                        <th className="px-3 py-2 text-right">Amount</th>
                        <th className="px-3 py-2 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {mockQuotes.map((q, i) => (
                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                          <td className="px-3 py-2 font-medium text-blue-600">{q.no}</td>
                          <td className="px-3 py-2 text-gray-600">{q.date}</td>
                          <td className="px-3 py-2 text-right font-bold text-gray-900">₹{q.amount.toLocaleString('en-IN')}</td>
                          <td className="px-3 py-2 text-center">
                            <span className={cn("px-1.5 py-0.5 rounded font-bold text-[8px] uppercase",
                              q.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                              q.status === 'Sent' ? 'bg-blue-100 text-blue-700' :
                              'bg-orange-100 text-orange-700'
                            )}>
                              {q.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Chart */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Revenue Overview</h3>
                  <select className="text-[10px] border border-gray-200 rounded px-2 py-1 outline-none focus:border-blue-500">
                    <option>This Year</option>
                    <option>Last Year</option>
                  </select>
                </div>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca3af' }} tickFormatter={(val) => val === 0 ? '0' : `${val/100000}L`} />
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} labelStyle={{ fontSize: 12, fontWeight: 'bold' }} itemStyle={{ fontSize: 12 }} />
                      <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Right Drawer: Add/Edit Form */}
        {isDrawerOpen && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-xl flex flex-col h-full shrink-0 w-[50%] animate-in slide-in-from-right-8 duration-300">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-900 text-lg">Add / Edit Client</h2>
              <button onClick={() => setIsDrawerOpen(false)} className="text-gray-400 hover:text-gray-900 p-1 rounded-md hover:bg-gray-100 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="flex border-b border-gray-100 px-4">
              <button 
                onClick={() => setDrawerTab('basic')}
                className={cn("px-4 py-3 text-xs font-bold border-b-2 transition-colors", drawerTab === 'basic' ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-900")}
              >
                Basic Details
              </button>
              <button 
                onClick={() => setDrawerTab('additional')}
                className={cn("px-4 py-3 text-xs font-bold border-b-2 transition-colors", drawerTab === 'additional' ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-900")}
              >
                Additional Details
              </button>
            </div>

            <div className="flex-1 overflow-auto custom-scrollbar p-6">
              
              {/* Logo Upload */}
              <div className="mb-6 flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 hover:bg-blue-50/50 hover:border-blue-200 transition-colors cursor-pointer group">
                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <UploadCloud size={20} className="text-gray-400 group-hover:text-blue-500" />
                </div>
                <p className="text-xs font-semibold text-gray-600">Upload Logo</p>
                <p className="text-[10px] text-gray-400">JPG, PNG (Max 2MB)</p>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Client Name <span className="text-red-500">*</span></label>
                  <Input defaultValue={selectedClient?.name} className="text-sm h-9" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Company Name <span className="text-red-500">*</span></label>
                  <Input defaultValue={selectedClient?.company} className="text-sm h-9" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Email <span className="text-red-500">*</span></label>
                  <Input defaultValue={selectedClient?.email} type="email" className="text-sm h-9" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Phone <span className="text-red-500">*</span></label>
                  <Input defaultValue={selectedClient?.phone} className="text-sm h-9" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Alternate Phone</label>
                  <Input defaultValue="+91 9812345670" className="text-sm h-9" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">GSTIN</label>
                  <Input defaultValue="09ABCDE1234F1Z5" className="text-sm h-9 uppercase font-mono" />
                </div>
                
                <div className="col-span-2 space-y-1.5 mt-2">
                  <label className="text-xs font-semibold text-gray-700">Billing Address <span className="text-red-500">*</span></label>
                  <textarea 
                    className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all custom-scrollbar" 
                    rows={3}
                    defaultValue="123 Business Park, Sector 5,&#10;Noida, Uttar Pradesh - 201301, India"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">City <span className="text-red-500">*</span></label>
                  <Input defaultValue={selectedClient?.city} className="text-sm h-9" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">State <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                    <option>Uttar Pradesh</option>
                    <option>Delhi</option>
                    <option>Maharashtra</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Country <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Pincode <span className="text-red-500">*</span></label>
                  <Input defaultValue="201301" className="text-sm h-9" />
                </div>

                <div className="space-y-1.5 mt-2">
                  <label className="text-xs font-semibold text-gray-700">Payment Terms</label>
                  <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                    <option>30 Days</option>
                    <option>Immediate</option>
                    <option>50% Advance</option>
                  </select>
                </div>
                <div className="space-y-1.5 mt-2">
                  <label className="text-xs font-semibold text-gray-700">Client Status</label>
                  <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>Prospect</option>
                  </select>
                </div>

                <div className="col-span-2 space-y-1.5 mt-2">
                  <label className="text-xs font-semibold text-gray-700">Notes</label>
                  <textarea 
                    className="w-full border border-gray-200 rounded-md p-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50 custom-scrollbar" 
                    rows={2}
                    defaultValue="Important client. Provide priority support."
                  />
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-100 flex items-center justify-end gap-2 bg-gray-50/80 rounded-b-xl">
              <Button onClick={() => setIsDrawerOpen(false)} variant="outline" className="text-sm h-9 bg-white">
                Cancel
              </Button>
              <Button onClick={() => setIsDrawerOpen(false)} className="bg-blue-600 hover:bg-blue-700 text-sm h-9">
                Save Client
              </Button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
