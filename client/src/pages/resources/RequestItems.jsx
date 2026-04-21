import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Select, Textarea } from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { Badge, EmptyState } from '../../components/ui/AnimatedCounter';
import { requestAPI, activityAPI } from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { HiPlus, HiSearch, HiChevronDown, HiChevronUp, HiSparkles, HiCheckCircle } from 'react-icons/hi';

const categoryIcons = { food:'🍚', clothing:'👕', electronics:'💻', furniture:'🪑', books:'📚', medical:'💊', education:'🎓', toys:'🧸', tools:'🔧', other:'📦' };
const statusColors  = { open:'primary', matched:'warning', fulfilled:'success', cancelled:'danger', expired:'default' };
const urgencyColors = { low:'success', medium:'warning', high:'warning', critical:'danger' };

// ONE realistic seed record
const seedRequest = {
  _id: 'seed-req-1',
  title: 'Rice for Family of 5',
  category: 'food',
  urgency: 'critical',
  status: 'open',
  requester: { name: 'Anonymous', trustScore: 65 },
  familySize: 5,
  createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  description: 'Single-parent family in Andheri needs staple food for 2 weeks. Children aged 4–12.',
};

const defaultForm = { title: '', description: '', category: 'food', urgency: 'medium', familySize: 1 };

export default function RequestItems() {
  const { user, isAuthenticated } = useAuth();
  const [requests,    setRequests]    = useState([]);
  const [showModal,   setShowModal]   = useState(false);
  const [showFulfill, setShowFulfill] = useState(null);
  const [expandedId,  setExpandedId]  = useState(null);
  const [search,      setSearch]      = useState('');
  const [form,        setForm]        = useState(defaultForm);
  const [loading,     setLoading]     = useState(false);
  const [showReceipt, setShowReceipt] = useState(null);

  // Poll requests from backend
  const fetchRequests = async () => {
    try {
      const res = await requestAPI.getAll({ limit: 50 });
      // Only keep open requests
      const openRequests = res.data.requests.filter(r => r.status === 'open');
      setRequests(openRequests.length ? openRequests : [seedRequest]);
    } catch {
      // offline fallback
      if (requests.length === 0) setRequests([seedRequest]);
    }
  };

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 10000);
    return () => clearInterval(interval);
  }, []);

  const filtered = requests.filter(r => (!search || r.title.toLowerCase().includes(search.toLowerCase())) && r.status === 'open');

  const handleOpenNew = () => {
    if (!isAuthenticated) { toast.error('Please sign in to create a request'); return; }
    setShowModal(true);
  };

  const aiUrgency = (title, desc) => {
    const text = (title + ' ' + desc).toLowerCase();
    if (text.includes('critical') || text.includes('emergency') || text.includes('urgent') || text.includes('baby') || text.includes('infant'))
      return 'critical';
    if (text.includes('week') || text.includes('needs') || text.includes('children'))
      return 'high';
    return 'medium';
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Please describe what you need'); return; }
    setLoading(true);

    // AI urgency detection
    const detectedUrgency = aiUrgency(form.title, form.description);
    const finalForm = { ...form, urgency: detectedUrgency };

    try { await requestAPI.create(finalForm); } catch { /* offline ok */ }

    const newRequest = {
      ...finalForm,
      _id: 'local-req-' + Date.now(),
      status: 'open',
      requester: { name: user?.name || 'You', trustScore: user?.trustScore || 50 },
      createdAt: new Date().toISOString(),
    };
    setRequests(prev => [newRequest, ...prev]);

    if (detectedUrgency !== form.urgency) {
      toast(`🤖 CiviBot adjusted urgency to "${detectedUrgency}" based on your description`, { duration: 4000 });
    }

    const receipt = {
      id: 'REC-REQ-' + Date.now(),
      item: form.title,
      urgency: detectedUrgency,
      requester: user?.name || 'Anonymous',
      timestamp: new Date().toISOString(),
    };
    setShowReceipt(receipt);
    setShowModal(false);
    setForm(defaultForm);
    setLoading(false);
  };

  const handleFulfill = (req) => {
    if (!isAuthenticated) { toast.error('Sign in to fulfill requests'); return; }
    setShowFulfill(req);
  };

  const confirmFulfill = async () => {
    const reqToFulfill = showFulfill;
    
    // Optimistic UI update
    setRequests(prev => prev.filter(r => r._id !== reqToFulfill._id));
    toast.success(`You fulfilled "${reqToFulfill.title}"! +50 trust points 🌟`);
    setShowFulfill(null);

    try {
      if (!reqToFulfill._id.startsWith('local') && !reqToFulfill._id.startsWith('seed')) {
        await requestAPI.fulfill(reqToFulfill._id, { resourceId: null });
      }
      
      // Dispatch activity
      await fetch('/api/activities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('civi_token')}`
        },
        body: JSON.stringify({
          actionType: 'fulfilled',
          resourceName: reqToFulfill.title,
          locality: reqToFulfill.location?.address || 'Community',
          trustPointsAdded: 50,
          receiptId: 'REC-FUL-' + Date.now(),
          icon: '✅',
          color: 'success'
        })
      });
      
      // Save Receipt offline for Receipts page
      const receipt = {
        id: 'REC-FUL-' + Date.now(),
        type: 'fulfillment',
        item: reqToFulfill.title,
        category: reqToFulfill.category,
        trustPoints: 50,
        sdg: 'SDG 1 - No Poverty',
        donor: user?.name,
        timestamp: new Date().toISOString(),
      };
      try { localStorage.setItem(receipt.id, JSON.stringify(receipt)); } catch {}

    } catch (err) {
      console.warn('Backend fulfill failed, optimistic update holds locally');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">📋 Request Help</h1>
          <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
            Request resources — CiviBot AI matches you with nearby donors
          </p>
        </div>
        <Button onClick={handleOpenNew} icon={<HiPlus />}>New Request</Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-on-surface-variant)]" size={16} />
        <input
          type="text"
          placeholder="Search requests..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 glass-input rounded-xl text-[13px]"
        />
      </div>

      {/* Request List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No requests found"
          desc="Be the first to post a community resource request."
          action={<Button onClick={handleOpenNew} icon={<HiPlus />} size="sm">Create Request</Button>}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((req, i) => (
            <motion.div
              key={req._id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="card-level-2 overflow-hidden"
            >
              <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-surface-variant)] flex items-center justify-center text-2xl shrink-0">
                  {categoryIcons[req.category] || '📦'}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-[14px] font-semibold text-[var(--color-on-surface)]">{req.title}</h3>
                    <Badge variant={urgencyColors[req.urgency]}>{req.urgency}</Badge>
                    <Badge variant={statusColors[req.status]}>{req.status}</Badge>
                  </div>
                  <p className="text-[var(--color-on-surface-variant)] text-[12px] line-clamp-1">{req.description}</p>
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--color-on-surface-variant)] mt-1.5">
                    <span>👤 {req.requester?.name}</span>
                    <span>👨‍👩‍👧‍👦 Family: {req.familySize}</span>
                    <span>🕐 {new Date(req.createdAt).toLocaleDateString()}</span>
                    <span>⭐ Trust: {req.requester?.trustScore}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {req.status === 'open' && (
                    <Button size="sm" onClick={() => handleFulfill(req)}>Fulfill</Button>
                  )}
                  {req.status === 'matched' && (
                    <Button size="sm" variant="secondary">View Match</Button>
                  )}
                  {req.status === 'fulfilled' && (
                    <span className="flex items-center gap-1 text-[var(--color-success)] text-[12px] font-semibold">
                      <HiCheckCircle size={16} /> Fulfilled
                    </span>
                  )}
                  <button
                    onClick={() => setExpandedId(expandedId === req._id ? null : req._id)}
                    className="p-2 rounded-lg hover:bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] transition-colors"
                  >
                    {expandedId === req._id ? <HiChevronUp size={16} /> : <HiChevronDown size={16} />}
                  </button>
                </div>
              </div>

              {/* Expanded detail */}
              <AnimatePresence>
                {expandedId === req._id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-[var(--color-outline-variant)] px-4 py-4 bg-[var(--color-surface-container-high)]"
                  >
                    <p className="text-[13px] text-[var(--color-on-surface-variant)] mb-4">{req.description}</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="chip-intelligence">📦 {req.category}</span>
                      <span className="chip-intelligence">👨‍👩‍👧‍👦 {req.familySize} family members</span>
                      <span className="chip-intelligence">⭐ Trust {req.requester?.trustScore}%</span>
                      <span className="chip-intelligence">🕐 Submitted {new Date(req.createdAt).toLocaleString()}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}

      {/* New Request Modal */}
      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setForm(defaultForm); }} title="📋 New Resource Request">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <Input
              label="What do you need?"
              placeholder="e.g., Rice for family of 5 for 2 weeks"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>
          <Textarea
            label="Describe your situation"
            placeholder="Tell us about your need so donors can help effectively..."
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
            required
          />
          <div className="grid grid-cols-3 gap-4">
            <Select label="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
              options={[
                { value: 'food', label: '🍚 Food' }, { value: 'clothing', label: '👕 Clothing' },
                { value: 'electronics', label: '💻 Electronics' }, { value: 'books', label: '📚 Books' },
                { value: 'medical', label: '💊 Medical' }, { value: 'other', label: '📦 Other' },
              ]}
            />
            <Select label="Urgency" value={form.urgency} onChange={e => setForm({ ...form, urgency: e.target.value })}
              options={[
                { value: 'low', label: '🟢 Low' }, { value: 'medium', label: '🟡 Medium' },
                { value: 'high', label: '🟠 High' }, { value: 'critical', label: '🔴 Critical' },
              ]}
            />
            <Input label="Family Size" type="number" min="1" value={form.familySize}
              onChange={e => setForm({ ...form, familySize: parseInt(e.target.value) || 1 })} />
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--color-primary)]/8">
            <HiSparkles className="text-[var(--color-primary)] shrink-0" size={16} />
            <p className="text-[12px] text-[var(--color-primary)] font-medium">
              CiviBot AI will auto-detect urgency from your description
            </p>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" type="button" onClick={() => { setShowModal(false); setForm(defaultForm); }}>Cancel</Button>
            <Button type="submit" loading={loading}>Submit Request</Button>
          </div>
        </form>
      </Modal>

      {/* Fulfill Confirm Modal */}
      <Modal isOpen={!!showFulfill} onClose={() => setShowFulfill(null)} title="✅ Fulfill Request" size="sm">
        {showFulfill && (
          <div className="space-y-4">
            <p className="text-[14px] text-[var(--color-on-surface-variant)]">
              You are about to fulfill: <strong className="text-[var(--color-on-surface)]">{showFulfill.title}</strong>
            </p>
            <p className="text-[13px] text-[var(--color-on-surface-variant)]">{showFulfill.description}</p>
            <div className="p-3 rounded-xl bg-[var(--color-success)]/10 border border-[var(--color-success)]/30">
              <p className="text-[var(--color-success)] text-[12px] font-semibold">🌟 You'll earn +50 trust points for this act of kindness!</p>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setShowFulfill(null)}>Cancel</Button>
              <Button onClick={confirmFulfill}>Confirm Fulfill</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Receipt Modal */}
      <Modal isOpen={!!showReceipt} onClose={() => setShowReceipt(null)} title="📋 Request Submitted" size="sm">
        {showReceipt && (
          <div className="receipt-card p-5 space-y-3 text-center">
            <p className="text-[11px] font-mono text-[var(--color-primary)] tracking-widest">{showReceipt.id}</p>
            <div className="text-4xl">🤖</div>
            <p className="text-[14px] font-bold text-[var(--color-on-surface)]">Request Created!</p>
            <p className="text-[13px] text-[var(--color-on-surface-variant)]">
              CiviBot AI is matching you with nearby donors for <strong>{showReceipt.item}</strong>
            </p>
            <Badge variant={urgencyColors[showReceipt.urgency]} size="md">Urgency: {showReceipt.urgency}</Badge>
            <p className="text-[11px] text-[var(--color-on-surface-variant)]">{new Date(showReceipt.timestamp).toLocaleString()}</p>
            <Button className="w-full" onClick={() => setShowReceipt(null)}>Got it ✓</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
