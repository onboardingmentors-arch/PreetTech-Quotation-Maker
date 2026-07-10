"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  PlusSquare, 
  FileText, 
  Users, 
  Briefcase, 
  LayoutTemplate, 
  BarChart3, 
  Settings, 
  User,
  Menu,
  Receipt
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'New Quotation', href: '/quotations/new', icon: PlusSquare },
  { name: 'All Quotations', href: '/quotations', icon: FileText },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Services', href: '/services', icon: Briefcase },
  { name: 'Invoices', href: '/invoices', icon: Receipt },
  { name: 'Templates', href: '/templates', icon: LayoutTemplate },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Profile', href: '/profile', icon: User },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={cn("bg-[#183a6b] text-white flex flex-col h-screen overflow-y-auto transition-all duration-300", isCollapsed ? "w-20" : "w-64")}>
      {/* Logo Area */}
      <div className={cn("flex py-6 border-b border-[#2d528b]/50 transition-all", isCollapsed ? "flex-col items-center gap-6" : "items-center justify-between px-6")}>
        <div className="flex items-center gap-2">
          <div className="bg-white/20 p-1.5 rounded-full backdrop-blur-sm border border-white/30 shrink-0">
            <div className="bg-white text-[#183a6b] font-bold rounded-full w-8 h-8 flex items-center justify-center text-xs">
              PT
            </div>
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden">
              <h1 className="font-bold text-lg tracking-wider leading-tight whitespace-nowrap">PREET</h1>
              <p className="text-[10px] tracking-[0.2em] text-blue-200 uppercase opacity-80 whitespace-nowrap">TECH</p>
            </div>
          )}
        </div>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-blue-200 hover:text-white transition-colors"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href) && (item.href !== '/' || pathname === '/');
          const isSettings = item.name === 'Settings';
          const Icon = item.icon;
          
          return (
            <div key={item.name} className="flex flex-col">
              <Link
                href={item.href}
                title={isCollapsed ? item.name : undefined}
                className={cn(
                  "flex items-center gap-3 py-3 rounded-xl transition-all duration-200",
                  isCollapsed ? "justify-center px-0" : "px-4",
                  isActive && !isSettings
                    ? "bg-blue-500 text-white shadow-md shadow-blue-500/20 font-medium"
                    : isActive && isSettings 
                    ? "bg-[#2d528b]/30 text-white font-medium"
                    : "text-blue-100/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon size={20} className={cn("shrink-0", isActive ? "text-white" : "text-blue-200")} />
                {!isCollapsed && (
                  <div className="flex-1 flex justify-between items-center">
                    <span className="text-sm truncate">{item.name}</span>
                    {isSettings && <span className="transform transition-transform text-blue-300">▼</span>}
                  </div>
                )}
              </Link>

              {/* Sub-menu for Settings */}
              {isSettings && isActive && !isCollapsed && (
                <div className="mt-2 ml-4 pl-4 border-l border-blue-400/30 space-y-1">
                  <div className="text-[10px] uppercase text-blue-300/70 font-bold mb-2 tracking-wider">Company Settings</div>
                  {[
                    'Company Profile',
                    'Bank Details',
                    'GST & Taxes',
                    'Email & SMS',
                    'Payment Settings',
                    'Terms & Conditions'
                  ].map((subItem, idx) => (
                    <Link
                      key={subItem}
                      href="#"
                      className={cn(
                        "block py-1.5 text-xs transition-colors",
                        idx === 0 ? "text-white font-medium flex items-center" : "text-blue-200/70 hover:text-white"
                      )}
                    >
                      {idx === 0 && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2 shadow-[0_0_8px_rgba(96,165,250,0.8)]"></span>}
                      {subItem}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom CTA */}
      {!isCollapsed && (
        <div className="p-4 mb-4">
          <div className="bg-linear-to-br from-[#2563eb] to-[#1e40af] p-5 rounded-2xl relative overflow-hidden shadow-lg shadow-blue-900/50">
            <div className="absolute -right-4 -top-4 opacity-20">
               <FileText size={80} />
            </div>
            <div className="relative z-10">
              <div className="bg-white/20 w-10 h-10 rounded-lg flex items-center justify-center mb-3">
                <FileText size={20} className="text-white" />
              </div>
              <p className="text-xs text-white/90 font-medium leading-relaxed mb-4">
                Create professional quotations in minutes and impress your clients.
              </p>
              <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-semibold py-2 h-auto shadow-sm">
                <PlusSquare size={14} className="mr-2" />
                Create New Quotation
              </Button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
