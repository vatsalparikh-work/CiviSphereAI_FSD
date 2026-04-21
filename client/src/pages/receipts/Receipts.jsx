import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/AnimatedCounter';
import { useAuth } from '../../context/AuthContext';
import { HiDownload, HiDocumentText, HiPrinter } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { generateReceiptPDF } from '../../utils/pdfGenerator';

const categoryIcons = { food:'🍚', clothing:'👕', electronics:'💻', furniture:'🪑', books:'📚', medical:'💊', education:'🎓', other:'📦' };

const DEMO_RECEIPTS = [
  {
    id: 'REC-DON-1712345001',
    type: 'donation',
    item: 'Fresh Rice Bags (5kg × 3)',
    category: 'food',
    quantity: 3,
    condition: 'new',
    carbonSaved: 9,
    donor: 'Demo User',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    sdg: 'SDG 2 – Zero Hunger',
    trustPoints: 30,
  },
  {
    id: 'REC-REQ-1712345002',
    type: 'request',
    item: 'Winter Clothing for 4-Person Family',
    category: 'clothing',
    quantity: 1,
    urgency: 'medium',
    requester: 'Demo User',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    sdg: 'SDG 1 – No Poverty',
    trustPoints: 10,
  },
];

const typeColor = { donation: 'success', request: 'primary', fulfillment: 'warning' };

export default function Receipts() {
  const { user } = useAuth();
  const [receipts,       setReceipts]       = useState([]);
  const [selectedReceipt,setSelectedReceipt]= useState(null);
  const [filter,         setFilter]         = useState('all');

  useEffect(() => {
    // Load from localStorage first, then show demo records
    const stored = [];
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith('REC-'));
      keys.forEach(k => { try { stored.push(JSON.parse(localStorage.getItem(k))); } catch {} });
    } catch {}
    // Always show demo records if no real receipts
    setReceipts(stored.length ? stored : DEMO_RECEIPTS);
  }, []);

  const filtered = filter === 'all' ? receipts : receipts.filter(r => r.type === filter);

  const handleDownload = (receipt) => {
    try {
      generateReceiptPDF(receipt);
      toast.success('Professional PDF Downloaded!');
    } catch (e) {
      toast.error('Failed to generate PDF. Make sure plugins are loaded.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">🧾 My Receipt History</h1>
          <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
            All your CiviSphere AI transactions — donations, requests, and fulfillments
          </p>
        </div>
        <Badge variant="primary" size="md">{filtered.length} total</Badge>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'donation', 'request', 'fulfillment'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-xl text-[12px] font-semibold capitalize transition-all ${
              filter === f
                ? 'bg-gradient-intelligence text-white shadow-[0_4px_16px_rgba(77,142,255,0.3)]'
                : 'bg-[var(--color-surface-container)] border border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)]'
            }`}
          >
            {f === 'all' ? '📄 All' : f === 'donation' ? '🎁 Donations' : f === 'request' ? '📋 Requests' : '✅ Fulfillments'}
          </button>
        ))}
      </div>

      {/* Receipt List */}
      {filtered.length === 0 ? (
        <GlassCard hover={false} className="py-16 text-center">
          <div className="text-5xl mb-4">🧾</div>
          <h3 className="text-[var(--color-on-surface)] font-semibold mb-2">No receipts yet</h3>
          <p className="text-[var(--color-on-surface-variant)] text-[13px]">Donate or request items to generate receipts.</p>
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {filtered.map((receipt, i) => (
            <motion.div
              key={receipt.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="receipt-card p-5 flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer hover:border-[var(--color-primary)]/40 transition-all"
              onClick={() => setSelectedReceipt(receipt)}
            >
              <div className="text-4xl shrink-0">{categoryIcons[receipt.category] || '📦'}</div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-[14px] font-semibold text-[var(--color-on-surface)] truncate">{receipt.item}</h3>
                  <Badge variant={typeColor[receipt.type]}>{receipt.type}</Badge>
                </div>
                <p className="text-[var(--color-on-surface-variant)] text-[12px]">
                  {new Date(receipt.timestamp).toLocaleString()} · {receipt.sdg}
                </p>
                <div className="flex flex-wrap gap-3 mt-1.5 text-[11px]">
                  {receipt.carbonSaved && (
                    <span className="text-[var(--color-success)]">🌿 {receipt.carbonSaved}kg CO₂ saved</span>
                  )}
                  <span className="text-[var(--color-primary)]">⭐ +{receipt.trustPoints} trust pts</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <p className="text-[10px] font-mono text-[var(--color-on-surface-variant)] hidden sm:block">{receipt.id}</p>
                <button
                  onClick={e => { e.stopPropagation(); handleDownload(receipt); }}
                  className="p-2 rounded-xl hover:bg-[var(--color-primary)]/15 text-[var(--color-primary)] transition-colors"
                  title="Download receipt"
                >
                  <HiDownload size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Receipt Detail Modal - inline */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedReceipt(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-md receipt-card p-7 space-y-5"
          >
            {/* Header stripe already from ::before */}
            <div className="text-center pt-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-intelligence flex items-center justify-center mx-auto mb-3">
                <HiDocumentText className="text-white text-[18px]" />
              </div>
              <p className="text-[10px] font-mono text-[var(--color-primary)] tracking-widest uppercase">CiviSphere AI Receipt</p>
              <p className="text-[11px] font-mono text-[var(--color-on-surface-variant)] mt-1">{selectedReceipt.id}</p>
            </div>

            <div className="space-y-2.5 text-[13px]">
              {[ 
                { label: 'Item', value: selectedReceipt.item },
                { label: 'Type', value: selectedReceipt.type },
                { label: 'Category', value: `${categoryIcons[selectedReceipt.category] || ''} ${selectedReceipt.category}` },
                selectedReceipt.quantity   && { label: 'Quantity',  value: `${selectedReceipt.quantity} units` },
                selectedReceipt.carbonSaved && { label: '🌿 CO₂ Saved', value: `${selectedReceipt.carbonSaved} kg` },
                { label: '⭐ Trust Points', value: `+${selectedReceipt.trustPoints}` },
                { label: '🌐 SDG Impact',   value: selectedReceipt.sdg },
                { label: '🕐 Date',         value: new Date(selectedReceipt.timestamp).toLocaleString() },
              ].filter(Boolean).map((row, i) => (
                <div key={i} className="flex justify-between border-b border-[var(--color-outline-variant)]/30 pb-2">
                  <span className="text-[var(--color-on-surface-variant)]">{row.label}</span>
                  <span className="text-[var(--color-on-surface)] font-medium text-right max-w-[55%]">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              <Button variant="ghost" className="flex-1" onClick={() => setSelectedReceipt(null)}>Close</Button>
              <Button className="flex-1" icon={<HiDownload />} onClick={() => handleDownload(selectedReceipt)}>Download</Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
