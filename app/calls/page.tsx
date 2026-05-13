'use client';

import { motion } from 'motion/react';
import { Card, Badge, Button } from '@/components/ui/core';
import { Phone, User, Filter, Download, Info, CheckCircle2, Play, AlertCircle, BarChart2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const calls = [
  {
    id: 1,
    phone: '+1 (555) 019-2834',
    date: 'Oct 24, 14:32',
    agent: 'Sales Agent Alpha',
    duration: '04:12',
    status: 'Completed',
    summary: 'Customer inquired about enterprise pricing tiers. Agent successfully qualified the lead and scheduled a follow-up demo for next Tuesday.',
    transcript: [
      { speaker: 'Agent', text: 'Absolutely, I can help with that. Our enterprise plans start at...' },
      { speaker: 'User', text: 'Okay, and does that include the priority support SLA?' }
    ]
  },
  {
    id: 2,
    phone: '+44 20 7123 4567',
    date: 'Oct 24, 15:01',
    agent: 'Support Agent Beta',
    duration: '01:45',
    status: 'In Progress',
    isLive: true,
    summary: 'User is reporting login issues with the new mobile app update. Agent is currently guiding through reset procedure.',
    analysis: 'Synthesizing knowledge base articles for OAuth2.0 troubleshooting...'
  },
  {
    id: 3,
    phone: '+1 (555) 987-6543',
    date: 'Oct 24, 11:15',
    agent: 'Sales Agent Alpha',
    duration: '00:15',
    status: 'Failed',
    summary: 'Call dropped unexpectedly due to network timeout on client side before intent could be established.',
    logs: [
      '[11:15:02] Connection established.',
      '[11:15:17] Error: Websocket closed abnormally (1006).'
    ]
  }
];

export default function CallLogs() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight text-primary">Call Logs</h1>
          <p className="text-on-surface-variant mt-1">Review recent agent interactions, summaries, and transcripts.</p>
        </motion.div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={16} />
            Filter
          </Button>
          <Button className="flex items-center gap-2">
            <Download size={16} />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-4">
          {calls.map((call, i) => (
            <motion.div
              key={call.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className={cn(
                "p-6 group relative overflow-hidden",
                call.isLive && "border-primary/50 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
              )}>
                {call.isLive && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/80" />
                )}
                
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-surface-container-high border border-border flex items-center justify-center">
                      <User size={24} className="text-on-surface-variant" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-primary">{call.phone}</h3>
                      <p className="font-mono-label text-[11px] text-on-surface-variant">
                        {call.date} • {call.agent}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="outline" className={cn(call.isLive && "animate-pulse")}>
                      {call.duration}
                    </Badge>
                    <Badge variant={
                      call.status === 'Completed' ? 'success' : 
                      call.status === 'In Progress' ? 'outline' : 
                      'error'
                    } className="flex items-center gap-1.5">
                      {call.status === 'In Progress' && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />}
                      {call.status}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="font-mono-label text-[10px] text-on-surface-variant uppercase tracking-widest block mb-1">
                      {call.isLive ? 'Live Analysis' : 'Summary'}
                    </span>
                    <p className="text-sm leading-relaxed text-on-surface">
                      {call.summary}
                    </p>
                  </div>

                  {call.transcript && (
                    <div className="bg-background border border-border rounded-lg p-4 relative overflow-hidden group/transcript">
                      <span className="font-mono-label text-[10px] text-on-surface-variant uppercase tracking-widest block mb-2">
                        Transcript Preview
                      </span>
                      <div className="space-y-2">
                        {call.transcript.map((line, idx) => (
                          <p key={idx} className="text-xs text-on-surface-variant">
                            <span className="text-primary font-semibold">{line.speaker}:</span> {line.text}
                          </p>
                        ))}
                      </div>
                      <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-background to-transparent opacity-60" />
                    </div>
                  )}

                  {call.isLive && (
                    <div className="bg-background border border-border rounded-lg p-6 flex flex-col items-center justify-center">
                      <div className="flex items-center gap-1.5 h-10 mb-4 scale-150">
                        {Array.from({ length: 15 }).map((_, idx) => (
                          <motion.div
                            key={idx}
                            className="w-[2px] bg-primary rounded-full shadow-[0_0_8px_rgba(255,255,255,0.4)]"
                            animate={{ height: ['40%', '90%', '60%', '100%', '30%', '70%'] }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.6 + (idx % 4) * 0.1,
                        delay: idx * 0.05,
                        ease: "easeInOut"
                      }}
                            style={{ height: '50%' }}
                          />
                        ))}
                      </div>
                      <p className="text-[10px] font-mono-label text-on-surface-variant animate-pulse">STREAMING LIVE DATA...</p>
                    </div>
                  )}

                  {call.logs && (
                    <div className="bg-background border border-border rounded-lg p-4">
                      <span className="font-mono-label text-[10px] text-on-surface-variant uppercase tracking-widest block mb-2">
                        System Logs
                      </span>
                      <div className="font-mono-label text-[11px] text-accent-red opacity-80 space-y-1">
                        {call.logs.map((log, idx) => (
                          <p key={idx}>{log}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="bg-surface-container-low/50">
            <h3 className="text-sm font-semibold text-primary mb-4 border-b border-border pb-2 flex items-center gap-2">
              <Info size={14} className="text-on-surface-variant" />
              Today&apos;s Overview
            </h3>
            <div className="space-y-6">
              <div>
                <p className="font-mono-label text-[10px] text-on-surface-variant uppercase mb-1">Total Calls</p>
                <div className="text-4xl font-semibold text-primary tracking-tighter">1,284</div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="font-mono-label text-[10px] text-on-surface-variant uppercase mb-1">Avg Duration</p>
                  <p className="text-xl font-semibold text-primary font-mono tracking-tight">03:45</p>
                </div>
                <div>
                  <p className="font-mono-label text-[10px] text-on-surface-variant uppercase mb-1">Success Rate</p>
                  <p className="text-xl font-semibold text-primary font-mono tracking-tight text-accent-green">94.2%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-surface-container-low/50">
            <h3 className="text-sm font-semibold text-primary mb-4 border-b border-border pb-2 flex items-center gap-2">
              <BarChart2 size={14} className="text-on-surface-variant" />
              Global Latency
            </h3>
            <div className="h-40 bg-background/50 border border-border rounded-lg relative flex items-end px-3 py-4 gap-2 group overflow-hidden">
              {[30, 50, 25, 75, 45, 90, 40, 60, 35, 80].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className={cn(
                    "w-full rounded-t-[1px] transition-all duration-300",
                    i === 5 ? "bg-primary opacity-90 shadow-[0_0_12px_rgba(255,255,255,0.2)]" : "bg-surface-container-highest group-hover:bg-surface-container-high"
                  )}
                />
              ))}
              <div className="absolute top-4 left-4">
                <p className="font-mono-label text-[9px] text-on-surface-variant uppercase tracking-widest">P99 Latency</p>
                <p className="text-2xl font-semibold text-primary font-mono tracking-tighter">420ms</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
