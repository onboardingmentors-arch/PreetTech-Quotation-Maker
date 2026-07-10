import React from 'react';
import { Search, Sun, Bell } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function Header() {
  return (
    <header className="h-20 bg-white/50 backdrop-blur-md border-b border-gray-100 flex items-center justify-end px-8 sticky top-0 z-40">
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            placeholder="Search quotations, clients..." 
            className="pl-10 bg-gray-50/50 border-gray-200 rounded-full h-10 focus-visible:ring-1 focus-visible:ring-blue-500 shadow-sm"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
            <Sun size={18} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors relative shadow-sm">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
              5
            </span>
          </button>
        </div>

        <div className="w-px h-8 bg-gray-200 mx-2"></div>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <Avatar className="h-10 w-10 border border-blue-100 bg-blue-50 text-blue-600 font-medium">
            <AvatarFallback className="bg-blue-100 text-blue-700">AM</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-gray-900 leading-none">Aman Mishra</span>
            <span className="text-xs text-gray-500 mt-1 leading-none">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}
