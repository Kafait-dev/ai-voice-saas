'use client';

import { motion } from 'motion/react';
import { Card, Button } from '@/components/ui/core';
import { Settings, Shield, Bell, Zap, Database, Globe, Save } from 'lucide-react';

const sections = [
  {
    title: 'Agent Preferences',
    icon: Zap,
    description: 'Configure default behavior for your AI agents.',
    settings: [
      { label: 'Voice Model', value: 'Gemini 1.5 Flash' },
      { label: 'Base Temperature', value: '0.7' },
      { label: 'Interruptibility', value: 'High' }
    ]
  },
  {
    title: 'Notifications',
    icon: Bell,
    description: 'Manage how you receive updates and alerts.',
    settings: [
      { label: 'In-app Alerts', value: 'Enabled' },
      { label: 'Lead Summaries', value: 'Daily' },
      { label: 'System Errors', value: 'Instant' }
    ]
  }
];

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-[1440px] mx-auto w-full">
      <div className="mb-8 flex items-center justify-between">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-semibold tracking-tight text-primary">Settings</h1>
          <p className="text-on-surface-variant mt-1">Configure your VoiceOS workspace and agent parameters.</p>
        </motion.div>
        <Button className="flex items-center gap-2">
          <Save size={16} />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card>
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-2 rounded bg-surface-container-highest">
                    <section.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-primary">{section.title}</h3>
                    <p className="text-xs text-on-surface-variant">{section.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {section.settings.map((setting) => (
                    <div key={setting.label} className="flex items-center justify-between py-2 border-b border-border/50">
                      <span className="font-mono-label text-xs text-on-surface">{setting.label}</span>
                      <span className="font-mono-label text-xs text-primary bg-surface-container px-2 py-1 rounded">{setting.value}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="bg-surface-container-low/50 border-accent-green/20">
            <h4 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2">
              <Shield size={14} className="text-accent-green" />
              API Security
            </h4>
            <div className="space-y-4">
              <div className="p-3 bg-background rounded border border-border">
                <p className="font-mono-label text-[10px] text-on-surface-variant uppercase mb-2">Workspace ID</p>
                <p className="font-mono text-xs text-primary">v_os_92jaks02nd9s</p>
              </div>
              <Button variant="outline" className="w-full text-xs py-1.5">Regenerate Keys</Button>
            </div>
          </Card>

          <Card className="bg-surface-container-low/50">
             <h4 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2">
              <Globe size={14} className="text-on-surface-variant" />
              Deployment
            </h4>
            <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
              Global infrastructure is managed by Aura Logic. All endpoints are currently utilizing US-EAST-1 regional clusters.
            </p>
            <div className="flex items-center gap-2 text-accent-green font-mono-label text-[10px]">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
              EDGE NODE: CONNECTED
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
