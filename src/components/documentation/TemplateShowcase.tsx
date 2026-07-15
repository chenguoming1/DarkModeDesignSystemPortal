import React, { useState } from 'react';
import { Button } from '../design-system/Button';
import { Card } from '../design-system/Card';
import { Input } from '../design-system/Input';
import { Badge, Tabs } from '../design-system/CommonUI';
import { 
  TrendingUp, Users, Cpu, Search, ChevronRight, ChevronLeft, 
  Settings, Key, Database, Mail, User, Shield, Terminal, ArrowRight, CheckCircle2, Star, Figma 
} from 'lucide-react';

export const TemplateShowcase: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      
      {/* Intro */}
      <div>
        <h2 className="text-xl font-bold text-zinc-50 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-indigo-400" />
          Production Layout Templates
        </h2>
        <p className="text-zinc-400 text-sm mt-1 max-w-3xl">
          These mockups are crafted exclusively from our core design system components. Switch between different templates to verify high-contrast layouts and responsive bento grids.
        </p>
      </div>

      {/* Tabs for different layout previews */}
      <Tabs
        id="template-tabs"
        items={[
          {
            id: 'dashboard',
            label: 'Analytics Dashboard',
            content: <DashboardTemplate />
          },
          {
            id: 'form',
            label: 'System Settings Form',
            content: <FormTemplate />
          },
          {
            id: 'landing',
            label: 'SaaS Landing Page',
            content: <LandingTemplate />
          }
        ]}
      />
    </div>
  );
};

// ==========================================
// 1. DASHBOARD LAYOUT TEMPLATE
// ==========================================
const DashboardTemplate: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 3;

  const mockTransactions = [
    { id: 'TX-9021', node: 'us-east-1a', status: 'success', latency: '4ms', load: '12%', date: '2026-07-03' },
    { id: 'TX-4521', node: 'eu-west-2c', status: 'success', latency: '12ms', load: '45%', date: '2026-07-03' },
    { id: 'TX-1029', node: 'ap-east-1b', status: 'warning', latency: '154ms', load: '89%', date: '2026-07-02' },
    { id: 'TX-8821', node: 'us-west-2a', status: 'success', latency: '6ms', load: '8%', date: '2026-07-02' },
    { id: 'TX-5511', node: 'sa-east-1d', status: 'danger', latency: 'timeout', load: '100%', date: '2026-07-01' },
    { id: 'TX-2029', node: 'us-east-2b', status: 'success', latency: '8ms', load: '18%', date: '2026-07-01' }
  ];

  const filteredData = mockTransactions.filter(tx => 
    tx.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tx.node.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in text-zinc-300">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-800 pb-5">
        <div>
          <h3 className="text-base font-semibold text-zinc-50">System Activity Center</h3>
          <p className="text-xs text-zinc-400 mt-1">Real-time status monitor of global CDN nodes.</p>
        </div>
        <div className="flex gap-2">
          <Button id="dash-reboot-btn" variant="secondary" size="sm">Download Log CSV</Button>
          <Button id="dash-create-btn" variant="primary" size="sm">Provision Node</Button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card 
          id="metric-revenue" 
          variant="bordered"
          className="bg-zinc-950/20"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">Processed Requests</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-50 mt-2">1,940,211</div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-1">
            <span>+14.2%</span>
            <span className="text-zinc-500">from past 24h</span>
          </div>
        </Card>

        <Card 
          id="metric-users" 
          variant="bordered"
          className="bg-zinc-950/20"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">Active Sockets</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-50 mt-2">4,812</div>
          <div className="flex items-center gap-1 text-[11px] text-cyan-400 mt-1">
            <span>+3.8%</span>
            <span className="text-zinc-500">live socket streams</span>
          </div>
        </Card>

        <Card 
          id="metric-performance" 
          variant="bordered"
          className="bg-zinc-950/20"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">CPU Average Load</span>
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-zinc-50 mt-2">34.8%</div>
          <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full" style={{ width: '34.8%' }} />
          </div>
        </Card>
      </div>

      {/* Interactive Table Container */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col mt-2">
        {/* Table Search Header */}
        <div className="px-5 py-4 border-b border-zinc-800 bg-zinc-950/15 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
          <span className="text-xs font-bold text-zinc-200 uppercase tracking-wider">Node Transaction Stream</span>
          <div className="relative w-full sm:w-64">
            <Input
              id="dashboard-search-input"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="Search TX or Node ID..."
              icon={<Search className="w-4 h-4 text-zinc-500" />}
              className="py-1.5 text-xs bg-zinc-950"
            />
          </div>
        </div>

        {/* Real Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800/80 bg-zinc-950/10 text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Deployment Node</th>
                <th className="p-4">Access Status</th>
                <th className="p-4">Endpoint Latency</th>
                <th className="p-4">CPU Overhead</th>
                <th className="p-4">Audit Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-850 text-xs">
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-zinc-500">
                    No matching node transaction records found.
                  </td>
                </tr>
              ) : (
                paginatedData.map((tx) => (
                  <tr key={tx.id} className="hover:bg-zinc-850/15 transition-colors">
                    <td className="p-4 font-mono font-bold text-zinc-200">{tx.id}</td>
                    <td className="p-4 text-zinc-300 font-mono">{tx.node}</td>
                    <td className="p-4">
                      {tx.status === 'success' && <Badge id={`badge-${tx.id}`} variant="success">Active</Badge>}
                      {tx.status === 'warning' && <Badge id={`badge-${tx.id}`} variant="warning">Throttling</Badge>}
                      {tx.status === 'danger' && <Badge id={`badge-${tx.id}`} variant="danger">Timeout</Badge>}
                    </td>
                    <td className="p-4 font-mono">{tx.latency}</td>
                    <td className="p-4 font-mono">{tx.load}</td>
                    <td className="p-4 text-zinc-500 font-mono">{tx.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="px-5 py-3 border-t border-zinc-800 bg-zinc-950/20 flex items-center justify-between text-xs text-zinc-500">
            <span>Showing record {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, filteredData.length)} of {filteredData.length} entries</span>
            <div className="flex gap-1.5">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-1 px-2.5 rounded bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-1 px-2.5 rounded bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 2. FORM LAYOUT TEMPLATE
// ==========================================
const FormTemplate: React.FC = () => {
  const [profileName, setProfileName] = useState('Heliexpert Admin');
  const [email, setEmail] = useState('heliexpertaung@gmail.com');
  const [apiKey, setApiKey] = useState('sk_live_51Msz79Fh83SAD9a0s8d9a');
  const [selectedStorage, setSelectedStorage] = useState('firestore');
  const [isSaving, setIsSaving] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!profileName) newErrors.profileName = 'Full Name is required.';
    if (!email.includes('@')) newErrors.email = 'Enter a valid organization email address.';
    if (apiKey.length < 10) newErrors.apiKey = 'API Security key must be at least 10 characters.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveToast(true);
      setTimeout(() => setSaveToast(false), 3000);
    }, 1200);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in text-zinc-300 py-2">
      <Card 
        id="settings-form-card" 
        variant="flat"
        header={
          <div className="flex items-center gap-2.5">
            <Settings className="w-4 h-4 text-indigo-400" />
            <span className="text-xs font-bold text-zinc-100 uppercase tracking-wider">Cluster Settings Console</span>
          </div>
        }
      >
        <form onSubmit={handleSettingsSave} className="flex flex-col gap-5">
          
          {/* User Section */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider border-b border-zinc-850 pb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              Administrative Identity
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                id="form-profile-name"
                label="Full Name"
                value={profileName}
                onChange={(e) => { setProfileName(e.target.value); if (errors.profileName) setErrors(prev => ({ ...prev, profileName: '' })); }}
                error={errors.profileName}
                placeholder="Admin Name"
                required
              />

              <Input
                id="form-profile-email"
                label="System Email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: '' })); }}
                error={errors.email}
                placeholder="admin@company.com"
                required
              />
            </div>
          </div>

          {/* Infrastructure Section */}
          <div className="flex flex-col gap-4 mt-1">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider border-b border-zinc-850 pb-1 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" />
              Cloud Storage Engines
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div 
                onClick={() => setSelectedStorage('firestore')}
                className={`p-4 rounded-xl border transition-all cursor-pointer select-none ${
                  selectedStorage === 'firestore' 
                    ? 'border-indigo-500 bg-indigo-950/15 text-zinc-100' 
                    : 'border-zinc-800 bg-zinc-950/20 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono">Firebase Firestore</span>
                  <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${selectedStorage === 'firestore' ? 'border-indigo-500 bg-indigo-500' : 'border-zinc-700'}`}>
                    {selectedStorage === 'firestore' && <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />}
                  </div>
                </div>
                <p className="text-[10px] text-zinc-500 mt-2 leading-relaxed">NoSQL Document Store. Highly scalable real-time sync engine.</p>
              </div>

              <div 
                onClick={() => setSelectedStorage('cloudsql')}
                className={`p-4 rounded-xl border transition-all cursor-pointer select-none ${
                  selectedStorage === 'cloudsql' 
                    ? 'border-indigo-500 bg-indigo-950/15 text-zinc-100' 
                    : 'border-zinc-800 bg-zinc-950/20 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono">Cloud SQL Postgres</span>
                  <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${selectedStorage === 'cloudsql' ? 'border-indigo-500 bg-indigo-500' : 'border-zinc-700'}`}>
                    {selectedStorage === 'cloudsql' && <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />}
                  </div>
                </div>
                <p className="text-[10px] text-zinc-500 mt-2 leading-relaxed">Relational database engine. ACID compliant transactional queries.</p>
              </div>
            </div>
          </div>

          {/* Security Credentials */}
          <div className="flex flex-col gap-4 mt-1">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider border-b border-zinc-850 pb-1 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              API Security Authorization
            </h4>

            <Input
              id="form-security-key"
              label="Private API Certificate"
              type="password"
              value={apiKey}
              onChange={(e) => { setApiKey(e.target.value); if (errors.apiKey) setErrors(prev => ({ ...prev, apiKey: '' })); }}
              error={errors.apiKey}
              icon={<Key className="w-4 h-4 text-zinc-500" />}
              placeholder="Enter secure node credential token..."
              helperText="Authorizes token-exchange between local environment and Figma REST endpoint API."
            />
          </div>

          {/* Submit Actions */}
          <div className="flex items-center justify-between border-t border-zinc-850 pt-4 mt-2">
            <span className="text-[10px] text-zinc-500 font-mono">Last backup: Just now</span>
            <div className="flex gap-2">
              <Button id="form-cancel" type="button" variant="ghost" size="sm">Reset Defaults</Button>
              <Button 
                id="form-save" 
                type="submit" 
                variant="primary" 
                size="sm" 
                isLoading={isSaving}
              >
                Save Deploy Config
              </Button>
            </div>
          </div>
        </form>
      </Card>

      {/* Save Success Toast alert */}
      {saveToast && (
        <div className="fixed bottom-6 right-6 bg-zinc-900 border border-emerald-500 text-zinc-200 p-4 rounded-xl shadow-2xl flex items-center gap-3 max-w-sm animate-fade-in z-50">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-zinc-100">Credentials Saved</span>
            <span className="text-[10px] text-zinc-400 mt-0.5">Configuration pushed to cluster environment.</span>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================
// 3. LANDING PAGE LAYOUT TEMPLATE
// ==========================================
const LandingTemplate: React.FC = () => {
  return (
    <div className="w-full flex flex-col gap-16 py-4 animate-fade-in text-zinc-300 bg-zinc-950 rounded-2xl border border-zinc-900 overflow-hidden relative">
      
      {/* Glow mesh elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center px-6 relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-950/40 text-indigo-300 rounded-full border border-indigo-850 text-xs font-mono mb-6">
          <Badge id="landing-tag" variant="info">Aether V1.0</Badge>
          <span>A Dark-Mode First Philosophy</span>
        </div>

        <h3 className="text-3xl md:text-5xl font-extrabold text-zinc-50 tracking-tight leading-tight max-w-2xl font-sans">
          The Design System Built for High Contrast Depth
        </h3>
        
        <p className="text-zinc-400 text-sm md:text-base mt-4 max-w-xl leading-relaxed">
          Craft gorgeous dark mode web products with reusable, accessible React elements compiled around Figma variable trees. Built with complete WCAG level AA guidelines.
        </p>

        <div className="flex gap-3.5 mt-8">
          <Button id="hero-get-started" variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
            Explore Registry
          </Button>
          <Button id="hero-github" variant="outline" size="lg">
            Github Source
          </Button>
        </div>
      </div>

      {/* Bento Grid Features */}
      <div className="max-w-5xl mx-auto px-6 w-full relative z-10 flex flex-col gap-4">
        <h4 className="text-xs font-bold text-center text-indigo-400 uppercase tracking-widest mb-2">Technical Foundations</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card 
            id="feat-contrast" 
            variant="hoverable" 
            className="bg-zinc-900/60 p-1"
            header={
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-indigo-950/60 border border-indigo-900/40 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-indigo-400" />
                </div>
                <span className="text-xs font-bold text-zinc-200">High Contrast Core</span>
              </div>
            }
          >
            <p className="text-xs text-zinc-400 leading-normal">
              Every token maps to high contrast requirements. No grey-on-grey readouts. Tested for outdoor readability.
            </p>
          </Card>

          <Card 
            id="feat-figma" 
            variant="hoverable" 
            className="bg-zinc-900/60 p-1"
            header={
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-orange-950/60 border border-orange-900/40 flex items-center justify-center shrink-0">
                  <Figma className="w-4 h-4 text-orange-400" />
                </div>
                <span className="text-xs font-bold text-zinc-200">Figma variable integrations</span>
              </div>
            }
          >
            <p className="text-xs text-zinc-400 leading-normal">
              Sync layout variables from design workspaces directly to React configurations using standard REST pipelines.
            </p>
          </Card>

          <Card 
            id="feat-typing" 
            variant="hoverable" 
            className="bg-zinc-900/60 p-1"
            header={
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded bg-cyan-950/60 border border-cyan-900/40 flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-xs font-bold text-zinc-200">Strict TypeScript Types</span>
              </div>
            }
          >
            <p className="text-xs text-zinc-400 leading-normal">
              Strictest type-safety for color values, spacing indices, button states, and helper configurations.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
