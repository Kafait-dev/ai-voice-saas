'use client';

import { motion } from 'motion/react';
import { Card, Badge, Button } from '@/components/ui/core';
import { Search, Filter, Calendar, SortDesc, Download, Upload, MoreHorizontal, ChevronLeft, ChevronRight, Waves } from 'lucide-react';
import { cn } from '@/lib/utils';

const leads = [
  { id: 1, name: 'Eleanor Vance', email: 'eleanor.v@example.com', phone: '+1 (555) 019-2834', status: 'NEW', score: 92, date: 'Oct 24, 2023' },
  { id: 2, name: 'Marcus Sterling', email: 'm.sterling@corp.net', phone: '+1 (555) 837-1049', status: 'CONTACTED', score: 45, date: 'Oct 23, 2023' },
  { id: 3, name: 'Sophia Chen', email: 'schen@innovate.io', phone: '+1 (555) 293-8475', status: 'QUALIFIED', score: 88, date: 'Oct 22, 2023' },
  { id: 4, name: 'David Ross', email: 'david.ross@logistics.co', phone: '+1 (555) 928-3746', status: 'NEW', score: 76, date: 'Oct 22, 2023' },
  { id: 5, name: 'Amina El-Sayed', email: 'amina.e@designstudio.net', phone: '+1 (555) 443-9012', status: 'CONTACTED', score: 52, date: 'Oct 21, 2023' },
];

export default function LeadsDirectory() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight text-primary">Leads Directory</h1>
          <p className="text-on-surface-variant mt-1">Manage and track your AI-generated sales pipeline.</p>
        </motion.div>
        
        <div className="flex items-center gap-2">
            <Button variant="outline" className="flex items-center gap-2">
                <Download size={14} />
                Export CSV
            </Button>
            <Button className="flex items-center gap-2">
                <Upload size={14} />
                Import Leads
            </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" className="px-3 py-1.5 h-auto flex items-center gap-2 text-xs">
            <Filter size={14} />
            All Statuses
          </Button>
          <Button variant="outline" className="px-3 py-1.5 h-auto flex items-center gap-2 text-xs">
            <Calendar size={14} />
            Last 30 Days
          </Button>
          <Button variant="outline" className="px-3 py-1.5 h-auto flex items-center gap-2 text-xs">
            <SortDesc size={14} />
            Score: High to Low
          </Button>
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            type="text" 
            placeholder="Search leads..." 
            className="w-full bg-background border border-border rounded py-1.5 pl-9 pr-4 font-mono-label text-xs outline-none focus:border-on-surface-variant transition-all"
          />
        </div>
      </div>

      <Card className="p-0 overflow-hidden bg-surface-container-low/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-surface-container-low">
                <th className="py-4 px-6 font-mono-label text-on-surface-variant text-[10px] tracking-widest uppercase">Name</th>
                <th className="py-4 px-6 font-mono-label text-on-surface-variant text-[10px] tracking-widest uppercase">Phone</th>
                <th className="py-4 px-6 font-mono-label text-on-surface-variant text-[10px] tracking-widest uppercase">Status</th>
                <th className="py-4 px-6 font-mono-label text-on-surface-variant text-[10px] tracking-widest uppercase">Score</th>
                <th className="py-4 px-6 font-mono-label text-on-surface-variant text-[10px] tracking-widest uppercase">Date Added</th>
                <th className="py-4 px-6 font-mono-label text-on-surface-variant text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {leads.map((lead, i) => (
                <motion.tr 
                  key={lead.id} 
                  className="hover:bg-surface-container/30 transition-colors group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <td className="py-4 px-6">
                    <div className="font-semibold text-sm text-primary">{lead.name}</div>
                    <div className="text-[11px] text-on-surface-variant mt-0.5">{lead.email}</div>
                  </td>
                  <td className="py-4 px-6 font-mono-label text-xs text-on-surface">
                    {lead.phone}
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant={
                      lead.status === 'NEW' ? 'default' : 
                      lead.status === 'QUALIFIED' ? 'success' : 
                      'outline'
                    }>
                      {lead.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "font-mono-label text-xs font-bold w-6",
                        lead.score >= 80 ? "text-primary" : "text-on-surface-variant"
                      )}>{lead.score}</span>
                      <div className="w-20 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${lead.score}%` }}
                          className={cn(
                            "h-full rounded-full",
                            lead.score >= 80 ? "bg-primary" : "bg-on-surface-variant/50"
                          )}
                          transition={{ duration: 1, delay: i * 0.1 }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-on-surface-variant font-mono-label text-xs">
                    {lead.date}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-border bg-surface-container-low flex items-center justify-between">
          <span className="font-mono-label text-[10px] text-on-surface-variant uppercase">Showing 1 to 5 of 124 entries</span>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-on-surface-variant hover:text-primary disabled:opacity-30 transition-colors" disabled>
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map(p => (
                <button 
                  key={p} 
                  className={cn(
                    "w-7 h-7 rounded font-mono-label text-[11px] flex items-center justify-center transition-all",
                    p === 1 ? "bg-primary text-background font-bold shadow-lg" : "text-on-surface hover:bg-surface-container-highest"
                  )}
                >
                  {p}
                </button>
              ))}
              <span className="text-on-surface-variant px-1 font-mono-label">...</span>
              <button className="w-7 h-7 rounded text-on-surface hover:bg-surface-container-highest font-mono-label text-[11px] transition-all">25</button>
            </div>
            <button className="p-1.5 text-on-surface-variant hover:text-primary transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
