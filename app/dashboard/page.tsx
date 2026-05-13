'use client';

import { motion } from 'motion/react';
import { Card, Badge, Button } from '@/components/ui/core';
import { Users, CheckCircle2, Percent, ArrowUp, ArrowDown, Plus, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { label: 'Total Leads', value: '1,284', trend: '+12.5%', isUp: true, icon: Users },
  { label: 'Qualified Leads', value: '842', trend: '+8.2%', isUp: true, icon: CheckCircle2 },
  { label: 'Conversion Rate', value: '27.4%', trend: '-2.1%', isUp: false, icon: Percent },
];

const activity = [
  { contact: 'John Doe', initials: 'JD', duration: '04:12', status: 'QUALIFIED', time: '10 min ago' },
  { contact: 'Alice Smith', initials: 'AS', duration: '01:45', status: 'CALLBACK', time: '24 min ago' },
  { contact: 'Michael Johnson', initials: 'MJ', duration: '00:30', status: 'VOICEMAIL', time: '1 hr ago' },
  { contact: 'Emma Wilson', initials: 'EW', duration: '08:22', status: 'QUALIFIED', time: '2 hrs ago' },
];

export default function Dashboard() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto w-full">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight text-primary">Dashboard</h1>
          <p className="text-on-surface-variant mt-1">Overview of your AI Agent performance.</p>
        </motion.div>
        <Button className="flex items-center gap-2">
          <Plus size={16} />
          New Campaign
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="h-full">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono-label text-on-surface-variant">{stat.label}</span>
                <stat.icon size={16} className="text-on-surface-variant" />
              </div>
              <div className="text-3xl font-semibold text-primary mb-2 tracking-tight">{stat.value}</div>
              <div className={cn(
                "flex items-center gap-1 font-mono-label text-[11px]",
                stat.isUp ? "text-accent-green" : "text-accent-red"
              )}>
                {stat.isUp ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                <span>{stat.trend} vs last week</span>
              </div>
            </Card>
          </motion.div>
        ))}
        {/* Placeholder/Loading State for variety */}
        <Card className="animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="h-4 w-24 bg-surface-container-highest rounded" />
              <Activity size={16} className="text-on-surface-variant" />
            </div>
            <div className="h-8 w-20 bg-surface-container-highest rounded mb-3" />
            <div className="h-4 w-32 bg-surface-container-highest rounded" />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-2 mb-4">
            <h2 className="text-lg font-semibold text-primary">Recent Activity</h2>
          </div>
          <Card className="p-0 overflow-hidden bg-surface-container-low/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-surface-container-low">
                    <th className="py-3 px-6 font-mono-label text-on-surface-variant">Contact</th>
                    <th className="py-3 px-6 font-mono-label text-on-surface-variant">Duration</th>
                    <th className="py-3 px-6 font-mono-label text-on-surface-variant">Status</th>
                    <th className="py-3 px-6 font-mono-label text-on-surface-variant text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {activity.map((row, i) => (
                    <motion.tr 
                      key={i} 
                      className="hover:bg-surface-container/30 transition-colors group"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                    >
                      <td className="py-4 px-6 flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-surface-container-highest flex items-center justify-center font-mono-label text-xs font-bold text-primary group-hover:bg-surface-container transition-colors">
                          {row.initials}
                        </div>
                        <span className="font-medium text-sm text-on-surface">{row.contact}</span>
                      </td>
                      <td className="py-4 px-6 font-mono-label text-xs text-on-surface-variant italic">
                        {row.duration}
                      </td>
                      <td className="py-4 px-6">
                        <Badge 
                          variant={
                            row.status === 'QUALIFIED' ? 'success' : 
                            row.status === 'CALLBACK' ? 'warning' : 
                            'outline'
                          }
                        >
                          {row.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-6 text-right text-on-surface-variant font-mono-label text-xs">
                        {row.time}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* System Status Sidebar */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-2 mb-4">
            <h2 className="text-lg font-semibold text-primary">System Status</h2>
            <div className="flex items-center gap-1.5 font-mono-label text-[10px] text-accent-green">
              <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
              ONLINE
            </div>
          </div>
          <Card className="space-y-6">
            <div>
              <div className="flex justify-between font-mono-label text-[11px] mb-2">
                <span className="text-on-surface-variant uppercase">Agent Capacity</span>
                <span className="text-primary font-bold">84%</span>
              </div>
              <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '84%' }}
                  className="h-full bg-primary"
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-mono-label text-[11px] mb-2">
                <span className="text-on-surface-variant uppercase">Avg Latency</span>
                <span className="text-primary font-bold">124ms</span>
              </div>
              <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '15%' }}
                  className="h-full bg-primary"
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-border">
              <span className="font-mono-label text-[10px] text-on-surface-variant block mb-4 uppercase tracking-wider">Live Audio Traffic</span>
              <div className="h-16 flex items-end justify-between gap-[3px] opacity-80">
                {[20, 45, 80, 40, 65, 95, 55, 30, 75, 50, 100, 70, 40, 60, 30, 50].map((h, i) => (
                  <motion.div
                    key={i}
                    className="w-full bg-primary rounded-t-[1px]"
                    animate={{ height: [`${h}%`, `${h * 0.6}%`, `${h * 0.8}%`, `${h}%`] }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 1 + (i % 5) * 0.2, 
                      delay: i * 0.05,
                      ease: "easeInOut"
                    }}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
