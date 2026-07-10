"use client";

import React from 'react';
import { 
  FileText, IndianRupee, CheckCircle, Hourglass, 
  ArrowUpRight, ArrowDownRight, Calendar as CalendarIcon, ChevronDown,
  Plus, Users, Briefcase, UploadCloud, BarChart3, Eye, Download, MoreHorizontal
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

// Dummy data for charts
const analyticsData = [
  { name: '1 May', quotations: 10, revenue: 1 },
  { name: '4 May', quotations: 25, revenue: 15 },
  { name: '7 May', quotations: 18, revenue: 10 },
  { name: '10 May', quotations: 22, revenue: 12 },
  { name: '13 May', quotations: 35, revenue: 20 },
  { name: '16 May', quotations: 22, revenue: 15 },
];

const pieData = [
  { name: 'Sent', value: 58, color: '#10b981' }, // green
  { name: 'Draft', value: 42, color: '#3b82f6' }, // blue
  { name: 'Accepted', value: 38, color: '#f59e0b' }, // yellow
  { name: 'Pending', value: 12, color: '#8b5cf6' }, // purple
  { name: 'Rejected', value: 6, color: '#ef4444' }, // red
];

// Dummy data for table
const recentQuotes = [
  { id: 'PT-2026-0156', client: 'ABC Enterprises', date: '16 May 2026', amount: '1,25,000', status: 'Sent' },
  { id: 'PT-2026-0155', client: 'Tech Solutions Ltd.', date: '15 May 2026', amount: '85,500', status: 'Draft' },
  { id: 'PT-2026-0154', client: 'Global Infotech', date: '14 May 2026', amount: '2,45,000', status: 'Accepted' },
  { id: 'PT-2026-0153', client: 'Creative Studios', date: '14 May 2026', amount: '65,000', status: 'Pending' },
  { id: 'PT-2026-0152', client: 'Digital World Pvt. Ltd.', date: '13 May 2026', amount: '1,95,000', status: 'Rejected' },
];

const getStatusColor = (status: string) => {
  switch(status) {
    case 'Sent': return 'bg-blue-100 text-blue-700';
    case 'Draft': return 'bg-gray-100 text-gray-700';
    case 'Accepted': return 'bg-green-100 text-green-700';
    case 'Pending': return 'bg-yellow-100 text-yellow-700';
    case 'Rejected': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back! Here&apos;s what&apos;s happening with your quotations.</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg px-4 py-2 flex items-center gap-2 text-sm text-gray-600 shadow-sm cursor-pointer hover:bg-gray-50">
          <CalendarIcon size={16} />
          <span>01 May 2026 - 16 May 2026</span>
          <ChevronDown size={16} className="ml-2 text-gray-400" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="TOTAL QUOTATIONS" 
          value="156" 
          trend="+ 18.6%" 
          trendUp={true} 
          icon={<FileText size={24} className="text-blue-600" />} 
          iconBg="bg-blue-50"
        />
        <StatCard 
          title="TOTAL REVENUE" 
          value="₹12,45,780" 
          trend="+ 22.4%" 
          trendUp={true} 
          icon={<IndianRupee size={24} className="text-white" />} 
          iconBg="bg-green-600"
        />
        <StatCard 
          title="ACCEPTED QUOTES" 
          value="98" 
          trend="+ 12.8%" 
          trendUp={true} 
          icon={<CheckCircle size={24} className="text-white" />} 
          iconBg="bg-yellow-500"
        />
        <StatCard 
          title="PENDING QUOTES" 
          value="42" 
          trend="- 8.3%" 
          trendUp={false} 
          icon={<Hourglass size={24} className="text-white" />} 
          iconBg="bg-purple-500"
        />
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Analytics Overview</h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <span>This Month</span>
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>
          
          <div className="flex justify-between items-center px-4 mb-2 text-xs text-gray-500">
            <span>Quotations</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span>Quotations</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span>Revenue (₹)</span>
              </div>
            </div>
            <span>Revenue (₹)</span>
          </div>

          <div className="h-62.5 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={10} tickFormatter={(val) => `${val}L`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line yAxisId="left" type="monotone" dataKey="quotations" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <QuickAction icon={<Plus size={18} className="text-blue-600" />} bg="bg-blue-50" title="New Quotation" desc="Create a new quotation" />
            <QuickAction icon={<Users size={18} className="text-green-600" />} bg="bg-green-50" title="Add Client" desc="Create new client" />
            <QuickAction icon={<Briefcase size={18} className="text-yellow-600" />} bg="bg-yellow-50" title="Add Service" desc="Create new service" />
            <QuickAction icon={<FileText size={18} className="text-purple-600" />} bg="bg-purple-50" title="Create Template" desc="Save quotation template" />
            <QuickAction icon={<UploadCloud size={18} className="text-cyan-600" />} bg="bg-cyan-50" title="Upload Letterhead" desc="Manage letterhead" />
            <QuickAction icon={<BarChart3 size={18} className="text-red-600" />} bg="bg-red-50" title="View Reports" desc="Analytics & reports" />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Quotes */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Quotes</h3>
            <span className="text-blue-600 text-sm font-medium cursor-pointer hover:underline">View All</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-400 uppercase bg-transparent border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3 font-medium">Quote No.</th>
                  <th className="px-4 py-3 font-medium">Client Name</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentQuotes.map((quote, idx) => (
                  <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <FileText size={16} className="text-blue-400" />
                        <span className="font-medium text-blue-600">{quote.id}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-gray-700 font-medium whitespace-nowrap">{quote.client}</td>
                    <td className="px-4 py-4 text-gray-500 whitespace-nowrap">{quote.date}</td>
                    <td className="px-4 py-4 text-gray-900 font-medium whitespace-nowrap">₹{quote.amount}</td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(quote.status)}`}>
                        {quote.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100">
                          <Eye size={14} />
                        </button>
                        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100">
                          <Download size={14} />
                        </button>
                        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-100">
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quotation Status Pie Chart */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900">Quotation Status</h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-600 flex items-center gap-1 cursor-pointer">
              <span>This Month</span>
              <ChevronDown size={12} className="text-gray-400" />
            </div>
          </div>
          
          <div className="flex-1 flex items-center justify-center relative min-h-50">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pt-4">
              <span className="text-3xl font-bold text-gray-900 leading-none">156</span>
              <span className="text-xs text-gray-500 mt-1">Total</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-y-2 mt-4 text-sm px-2">
             <div className="flex items-center justify-between col-span-2 text-xs">
                {/* Legend items */}
             </div>
             {pieData.map((item, idx) => (
               <div key={idx} className="flex items-center justify-between w-full pr-4 pb-1">
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                   <span className="text-gray-600 text-xs">{item.name}</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <span className="font-semibold text-gray-900 text-xs">{item.value}</span>
                 </div>
               </div>
             ))}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-600">Overall conversion rate</span>
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-gray-900">61.5%</span>
              <div className="flex items-center text-green-600 text-xs font-medium">
                <ArrowUpRight size={12} />
                <span>12.4%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Info */}
      <div className="flex items-center justify-between text-xs text-gray-400 mt-8 pb-4">
        <p>© 2026 Preet Tech (OPC) Private Limited. All rights reserved.</p>
        <p>Version 1.0.0</p>
      </div>
    </div>
  );
}

// Subcomponents

function StatCard({ title, value, trend, trendUp, icon, iconBg }: { title: string, value: string, trend: string, trendUp: boolean, icon: React.ReactNode, iconBg: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 relative overflow-hidden group hover:shadow-md transition-shadow cursor-default">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-semibold text-blue-600/80 mb-1 tracking-wider uppercase">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-sm ${iconBg}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-center text-xs">
        <span className={`font-semibold flex items-center ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
          {trendUp ? <ArrowUpRight size={14} className="mr-0.5" /> : <ArrowDownRight size={14} className="mr-0.5" />}
          {trend}
        </span>
        <span className="text-gray-400 ml-1.5">from last month</span>
      </div>
    </div>
  );
}

function QuickAction({ icon, bg, title, desc }: { icon: React.ReactNode, bg: string, title: string, desc: string }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg border border-gray-50 hover:border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer group">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${bg} group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-semibold text-gray-900 leading-tight">{title}</h4>
        <p className="text-[10px] text-gray-500 mt-1 leading-tight">{desc}</p>
      </div>
    </div>
  );
}
