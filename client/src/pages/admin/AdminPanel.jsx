import { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/AnimatedCounter';
import { HiSearch, HiShieldCheck, HiBan, HiCheck } from 'react-icons/hi';

const sampleUsers = [
  { _id: '1', name: 'Priya Sharma', email: 'priya@example.com', role: 'resident', trustScore: 82, level: 5, donationCount: 25, isBanned: false, isVerified: true, createdAt: '2026-01-15' },
  { _id: '2', name: 'Rahul Patel', email: 'rahul@example.com', role: 'volunteer', trustScore: 88, level: 7, donationCount: 50, isBanned: false, isVerified: true, createdAt: '2026-01-10' },
  { _id: '3', name: 'HelpIndia Foundation', email: 'ngo@helpindia.org', role: 'ngo', trustScore: 92, level: 8, donationCount: 200, isBanned: false, isVerified: true, createdAt: '2025-12-01' },
  { _id: '4', name: 'Amita Desai', email: 'amita@example.com', role: 'resident', trustScore: 70, level: 3, donationCount: 8, isBanned: false, isVerified: true, createdAt: '2026-02-20' },
  { _id: '5', name: 'Suspicious User', email: 'fake@test.com', role: 'resident', trustScore: 15, level: 1, donationCount: 0, isBanned: true, isVerified: false, createdAt: '2026-04-01' },
];

const fraudReports = [
  { _id: '1', reporter: 'Priya S.', reported: 'Suspicious User', type: 'fake_listing', severity: 8, status: 'pending', createdAt: '2026-04-08' },
  { _id: '2', reporter: 'Rahul P.', reported: 'Unknown User', type: 'duplicate_request', severity: 5, status: 'investigating', createdAt: '2026-04-07' },
  { _id: '3', reporter: 'System AI', reported: 'Bot Account', type: 'identity_fraud', severity: 9, status: 'confirmed', createdAt: '2026-04-05' },
];

const auditLogs = [
  { action: 'User login', module: 'auth', user: 'Admin User', status: 'success', time: '10m ago' },
  { action: 'Resource created', module: 'resource', user: 'Priya S.', status: 'success', time: '1h ago' },
  { action: 'Ban user', module: 'admin', user: 'Admin User', status: 'success', time: '2h ago' },
  { action: 'Emergency declared', module: 'disaster', user: 'Admin User', status: 'success', time: '5h ago' },
  { action: 'Fraud report filed', module: 'admin', user: 'System AI', status: 'success', time: '6h ago' },
];

const roleColors = { resident: 'primary', volunteer: 'accent', ngo: 'success', csr: 'warning', admin: 'danger', superadmin: 'danger' };

export default function AdminPanel({ view = 'users' }) {
  const [tab, setTab] = useState(view);
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-display text-n-0">🛡️ Admin Governance</h1>
        <p className="text-n-400 mt-1">Platform moderation, fraud management, and audit controls</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {[
          { id: 'users', label: '👥 Users', icon: '' },
          { id: 'fraud', label: '🚨 Fraud Reports', icon: '' },
          { id: 'audit', label: '📋 Audit Logs', icon: '' },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${tab === t.id ? 'btn-gradient text-n-0' : 'glass-input text-n-400 hover:text-n-0'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Users Tab */}
      {tab === 'users' && (
        <GlassCard hover={false}>
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1">
              <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-n-400" />
              <input type="text" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-n-0 text-sm" />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="text-left text-n-400 text-xs uppercase border-b border-white/10"><th className="pb-3 px-2">User</th><th className="pb-3 px-2">Role</th><th className="pb-3 px-2">Trust</th><th className="pb-3 px-2">Donations</th><th className="pb-3 px-2">Status</th><th className="pb-3 px-2">Actions</th></tr></thead>
              <tbody>
                {sampleUsers.filter(u => !search || u.name.toLowerCase().includes(search.toLowerCase())).map((u, i) => (
                  <tr key={u._id} className="border-b border-white/5 hover:bg-n-700/30 transition-colors">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-n-0 text-xs font-bold">{u.name.charAt(0)}</div>
                        <div><p className="text-n-0 text-sm font-medium">{u.name}</p><p className="text-n-500 text-xs">{u.email}</p></div>
                      </div>
                    </td>
                    <td className="py-3 px-2"><Badge variant={roleColors[u.role]} size="sm">{u.role}</Badge></td>
                    <td className="py-3 px-2"><span className={`text-sm font-bold ${u.trustScore > 70 ? 'text-emerald-400' : u.trustScore > 40 ? 'text-amber-400' : 'text-rose-400'}`}>{u.trustScore}%</span></td>
                    <td className="py-3 px-2 text-n-0 text-sm">{u.donationCount}</td>
                    <td className="py-3 px-2">{u.isBanned ? <Badge variant="danger">Banned</Badge> : <Badge variant="success">Active</Badge>}</td>
                    <td className="py-3 px-2">
                      <div className="flex gap-2">
                        {u.isBanned ? <Button size="sm" variant="success" icon={<HiCheck />}>Unban</Button> : <Button size="sm" variant="danger" icon={<HiBan />}>Ban</Button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      )}

      {/* Fraud Tab */}
      {tab === 'fraud' && (
        <div className="space-y-4">
          {fraudReports.map((report, i) => (
            <motion.div key={report._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <GlassCard className={report.severity > 7 ? 'border-rose-500/30' : ''} hover={false}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-n-0 font-semibold">{report.type.replace('_', ' ').toUpperCase()}</h3>
                      <Badge variant={report.status === 'confirmed' ? 'danger' : report.status === 'investigating' ? 'warning' : 'primary'}>{report.status}</Badge>
                    </div>
                    <p className="text-n-400 text-sm">Reporter: {report.reporter} → Reported: {report.reported}</p>
                    <p className="text-n-500 text-xs mt-1">Severity: {'🔴'.repeat(Math.ceil(report.severity / 3))} ({report.severity}/10) • {report.createdAt}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="success">Dismiss</Button>
                    <Button size="sm" variant="danger">Confirm</Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* Audit Tab */}
      {tab === 'audit' && (
        <GlassCard hover={false}>
          <div className="space-y-3">
            {auditLogs.map((log, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-4 p-3 rounded-xl hover:bg-n-700/30 transition-colors">
                <div className={`w-2 h-2 rounded-full ${log.status === 'success' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                <div className="flex-1">
                  <p className="text-n-0 text-sm"><span className="font-medium">{log.user}</span> — {log.action}</p>
                  <p className="text-n-500 text-xs">{log.module} module</p>
                </div>
                <span className="text-n-500 text-xs">{log.time}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
