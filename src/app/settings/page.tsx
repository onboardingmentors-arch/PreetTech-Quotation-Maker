"use client";

import React, { useState } from 'react';
import { 
  ChevronRight, 
  Save, 
  UploadCloud, 
  Trash2, 
  Building2, 
  FileText, 
  Settings2,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('Company Profile');

  const tabs = [
    { name: 'Company Profile', icon: Building2 },
    { name: 'Bank Details', icon: Building2 },
    { name: 'GST & Taxes', icon: FileText },
    { name: 'UPI Details', icon: FileText },
    { name: 'Signature & Stamp', icon: FileText },
    { name: 'Other Settings', icon: Settings2 },
  ];

  return (
    <div className="max-w-[1600px] mx-auto min-h-screen pb-10">
      
      {/* Header */}
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Company Settings</h1>
          <div className="text-sm text-gray-500 flex items-center gap-2">
            <span>Dashboard</span>
            <ChevronRight size={14} className="text-gray-400" />
            <span>Settings</span>
            <ChevronRight size={14} className="text-gray-400" />
            <span className="text-gray-900 font-medium">{activeTab}</span>
          </div>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 h-9 px-4 text-sm font-semibold shadow-sm">
          <Save size={16} className="mr-2" /> Save Changes
        </Button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 p-2 shadow-sm mb-6 flex overflow-x-auto custom-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={cn(
              "flex items-center px-6 py-2.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap",
              activeTab === tab.name
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-lg"
            )}
          >
            {tab.name === 'Company Profile' && (
              <span className={cn("p-1 rounded border mr-2 flex items-center justify-center", activeTab === tab.name ? "bg-blue-50 text-blue-500 border-blue-100" : "text-gray-400 border-transparent")}>
                <Building2 size={14} />
              </span>
            )}
            {tab.name === 'Bank Details' && (
              <span className={cn("p-1 rounded border mr-2 flex items-center justify-center", activeTab === tab.name ? "bg-blue-50 text-blue-500 border-blue-100" : "text-gray-400 border-transparent")}>
                <Building2 size={14} />
              </span>
            )}
            {tab.name !== 'Company Profile' && tab.name !== 'Bank Details' && <tab.icon size={16} className={cn("mr-2", activeTab === tab.name ? "text-blue-500" : "opacity-50")} />}
            {tab.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        
        {/* Left Column (Forms) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Company Profile Content */}
          {activeTab === 'Company Profile' && (
            <>
              {/* Company Information Card */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h2 className="font-bold text-gray-900">Company Information</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Company Name <span className="text-red-500">*</span></label>
                <Input defaultValue="PREET TECH (OPC) PRIVATE LIMITED" className="text-sm h-9 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Company Type</label>
                <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white">
                  <option>Private Limited</option>
                  <option>OPC</option>
                  <option>Proprietorship</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Company Email <span className="text-red-500">*</span></label>
                <Input defaultValue="info@preettech.com" type="email" className="text-sm h-9 border-gray-200" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">CIN</label>
                <Input defaultValue="U62013UT2026OPC021112" className="text-sm h-9 border-gray-200 uppercase" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Phone Number <span className="text-red-500">*</span></label>
                <Input defaultValue="+91 9756667397" className="text-sm h-9 border-gray-200" />
              </div>
              <div className="space-y-1.5 relative">
                <label className="text-xs font-semibold text-gray-700">Established Date</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <Input defaultValue="01/06/2026" className="text-sm h-9 border-gray-200 pl-9" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Alternate Phone</label>
                <Input defaultValue="+91 8650123456" className="text-sm h-9 border-gray-200" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">PAN Number</label>
                <Input defaultValue="AAJCP1234A" className="text-sm h-9 border-gray-200 uppercase" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Website</label>
                <Input defaultValue="www.preettech.com" className="text-sm h-9 border-gray-200" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Industry</label>
                <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white">
                  <option>Information Technology</option>
                  <option>Marketing</option>
                  <option>Consulting</option>
                </select>
              </div>

            </div>
          </div>

          {/* Registered Address Card */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h2 className="font-bold text-gray-900">Registered Address</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Address Line 1 <span className="text-red-500">*</span></label>
                <Input defaultValue="3/118 Subhash Nagar" className="text-sm h-9 border-gray-200" />
              </div>
              
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Address Line 2</label>
                <Input defaultValue="Near Haldwani Bus Stand" className="text-sm h-9 border-gray-200" />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">City <span className="text-red-500">*</span></label>
                <Input defaultValue="Haldwani" className="text-sm h-9 border-gray-200" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">State <span className="text-red-500">*</span></label>
                <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white">
                  <option>Uttarakhand</option>
                  <option>Uttar Pradesh</option>
                  <option>Delhi</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Country <span className="text-red-500">*</span></label>
                <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white">
                  <option>India</option>
                  <option>USA</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Pincode <span className="text-red-500">*</span></label>
                <Input defaultValue="263139" className="text-sm h-9 border-gray-200" />
              </div>

            </div>
          </div>

          {/* Business Details Card */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-10">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h2 className="font-bold text-gray-900">Business Details</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">GST Number <span className="text-red-500">*</span></label>
                <Input defaultValue="09ABCDE1234F1Z5" className="text-sm h-9 border-gray-200 uppercase" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">HSN/SAC Code (Default)</label>
                <Input defaultValue="998313" className="text-sm h-9 border-gray-200" />
              </div>

              <div className="col-span-2 space-y-1.5 mt-2">
                <label className="text-xs font-semibold text-gray-700">Business Description</label>
                <textarea 
                  className="w-full border border-gray-200 rounded-md p-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all custom-scrollbar bg-white" 
                  rows={4}
                  defaultValue="We provide innovative IT solutions including web development, mobile apps, software development, digital marketing and branding services."
                />
              </div>

            </div>
          </div>
            </>
          )}

          {/* Bank Details Content */}
          {activeTab === 'Bank Details' && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-10">
              <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <h2 className="font-bold text-gray-900">Bank Account Information</h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Bank Name <span className="text-red-500">*</span></label>
                  <Input defaultValue="State Bank of India" className="text-sm h-9 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Account Type <span className="text-red-500">*</span></label>
                  <select className="w-full border border-gray-200 rounded-md px-3 h-9 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white">
                    <option>Current Account</option>
                    <option>Savings Account</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Account Holder Name <span className="text-red-500">*</span></label>
                  <Input defaultValue="PREET TECH OPC PRIVATE LIMITED" className="text-sm h-9 border-gray-200" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Account Number <span className="text-red-500">*</span></label>
                  <Input defaultValue="31234567890" className="text-sm h-9 border-gray-200" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">IFSC Code <span className="text-red-500">*</span></label>
                  <Input defaultValue="SBIN0001234" className="text-sm h-9 border-gray-200 uppercase" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Branch Name</label>
                  <Input defaultValue="Haldwani Main Branch" className="text-sm h-9 border-gray-200" />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Swift Code</label>
                  <Input defaultValue="SBININBBXXX" className="text-sm h-9 border-gray-200 uppercase" />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Right Column (Media Uploads) */}
        <div className="space-y-6">
          
          {activeTab === 'Company Profile' && (
            <>
              {/* Company Logo */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 relative">
                <button className="absolute top-4 right-4 p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md border border-red-100 transition-colors">
                  <Trash2 size={16} />
                </button>
                <h2 className="font-bold text-gray-900 mb-6">Company Logo</h2>
                
                <div className="flex flex-col items-center justify-center">
                  <div className="w-full h-32 flex items-center justify-center mb-6 px-4">
                    {/* Simulating the logo from the screenshot */}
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
                  </div>
                  
                  <div className="text-center space-y-3">
                    <p className="text-[10px] text-gray-500">
                      Recommended size: 300 x 100px<br/>
                      Formats: PNG, JPG, SVG (Max 2MB)
                    </p>
                    <Button variant="outline" className="h-9 text-sm font-semibold text-gray-700 border-gray-300">
                      <UploadCloud size={16} className="mr-2" /> Upload New Logo
                    </Button>
                  </div>
                </div>
              </div>

              {/* Authorized Signature */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 relative">
                <button className="absolute top-4 right-4 p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md border border-red-100 transition-colors">
                  <Trash2 size={16} />
                </button>
                <h2 className="font-bold text-gray-900 mb-6">Authorized Signature</h2>
                
                <div className="flex flex-col items-center justify-center">
                  <div className="w-full h-28 flex items-center justify-center mb-6 bg-gray-50/50 rounded-lg border border-dashed border-gray-200">
                    {/* Simulated signature cursive */}
                    <div className="text-5xl text-blue-900/80 -rotate-6 opacity-80" style={{ fontFamily: 'cursive' }}>
                      Aman
                    </div>
                    <div className="absolute w-40 h-px bg-blue-900/30 translate-y-6"></div>
                  </div>
                  
                  <div className="text-center space-y-3">
                    <p className="text-[10px] text-gray-500">
                      Recommended size: 250 x 80px<br/>
                      Formats: PNG, JPG (Max 2MB)
                    </p>
                    <Button variant="outline" className="h-9 text-sm font-semibold text-gray-700 border-gray-300">
                      <UploadCloud size={16} className="mr-2" /> Upload Signature
                    </Button>
                  </div>
                </div>
              </div>

              {/* Company Stamp */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 relative">
                <button className="absolute top-4 right-4 p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md border border-red-100 transition-colors">
                  <Trash2 size={16} />
                </button>
                <h2 className="font-bold text-gray-900 mb-6">Company Stamp</h2>
                
                <div className="flex flex-col items-center justify-center">
                  <div className="w-full h-40 flex items-center justify-center mb-6">
                    {/* Simulated Stamp */}
                    <div className="w-32 h-32 rounded-full border-2 border-purple-800 flex items-center justify-center relative p-1 opacity-80">
                       <div className="w-full h-full rounded-full border border-purple-800 flex items-center justify-center text-center p-2 relative">
                         <span className="text-purple-800 font-bold text-2xl">PT</span>
                         {/* Circular Text simulation */}
                         <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-spin-slow" style={{ animationDuration: '20s' }}>
                           <path id="curve" d="M 10,50 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="transparent" />
                           <text className="text-[10px] fill-purple-800 font-bold tracking-widest" width="500">
                             <textPath href="#curve" startOffset="0">
                               PREET TECH (OPC) PVT. LTD. • HALDWANI •
                             </textPath>
                           </text>
                         </svg>
                       </div>
                    </div>
                  </div>
                  
                  <div className="text-center space-y-3">
                    <p className="text-[10px] text-gray-500">
                      Recommended size: 200 x 200px<br/>
                      Formats: PNG, JPG (Max 2MB)
                    </p>
                    <Button variant="outline" className="h-9 text-sm font-semibold text-gray-700 border-gray-300">
                      <UploadCloud size={16} className="mr-2" /> Upload Stamp
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'Bank Details' && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 relative">
              <h2 className="font-bold text-gray-900 mb-6">Cancelled Cheque / QR Code</h2>
              <div className="flex flex-col items-center justify-center">
                <div className="w-full h-32 flex items-center justify-center mb-6 bg-gray-50/50 rounded-lg border border-dashed border-gray-300">
                  <span className="text-gray-400 font-medium">No Image Uploaded</span>
                </div>
                <div className="text-center space-y-3">
                  <p className="text-[10px] text-gray-500">
                    Upload a cancelled cheque or UPI QR code to print on your invoices.<br/>
                    Formats: PNG, JPG (Max 2MB)
                  </p>
                  <Button variant="outline" className="h-9 text-sm font-semibold text-gray-700 border-gray-300">
                    <UploadCloud size={16} className="mr-2" /> Upload Image
                  </Button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
