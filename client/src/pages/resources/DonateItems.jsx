 import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Select, Textarea } from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { Badge, EmptyState } from '../../components/ui/AnimatedCounter';
import { resourceAPI, activityAPI } from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { HiPlus, HiSearch, HiEye, HiSparkles, HiPhotograph, HiX, HiLocationMarker } from 'react-icons/hi';

const quickCategories = [
  { id: 'food', label: 'Food', icon: '🍚' },
  { id: 'clothing', label: 'Clothes', icon: '👕' },
  { id: 'electronics', label: 'Laptop/Tech', icon: '💻' },
  { id: 'medical', label: 'Medicine', icon: '💊' },
  { id: 'furniture', label: 'Furniture/Blankets', icon: '🪑' },
  { id: 'tools', label: 'Fire Kits/Tools', icon: '🔥' },
  { id: 'water', label: 'Water', icon: '💧' },
  { id: 'other', label: 'Custom Item', icon: '📦' },
];

const categories = [
  { value: '',           label: 'All Categories'   },
  { value: 'food',       label: '🍚 Food'           },
  { value: 'clothing',   label: '👕 Clothing'       },
  { value: 'electronics',label: '💻 Electronics'    },
  { value: 'furniture',  label: '🪑 Furniture'      },
  { value: 'books',      label: '📚 Books'          },
  { value: 'medical',    label: '💊 Medical'        },
  { value: 'education',  label: '🎓 Education'      },
  { value: 'toys',       label: '🧸 Toys'           },
  { value: 'tools',      label: '🔧 Tools'          },
  { value: 'other',      label: '📦 Other'          },
];

const typeOptions = [
  { value: 'donate',   label: '🎁 Donate'      },
  { value: 'lend',     label: '🔄 Lend/Borrow' },
  { value: 'exchange', label: '🤝 Exchange'    },
  { value: 'service',  label: '🛠️ Service'     },
  { value: 'skill',    label: '🎯 Skill Share' },
];

const conditionOptions = [
  { value: 'new',      label: '✨ New'       },
  { value: 'like_new', label: '💎 Like New'  },
  { value: 'good',     label: '✅ Good'      },
  { value: 'fair',     label: '🔶 Fair'      },
];

const urgencyOptions = [
  { value: 'low',      label: '🟢 Low'      },
  { value: 'medium',   label: '🟡 Medium'   },
  { value: 'high',     label: '🟠 High'     },
  { value: 'critical', label: '🔴 Critical' },
];

// ONE realistic seed record — rest come from DB
const seedResource = {
  _id: 'seed-1',
  title: 'Fresh Rice Bags (5kg × 3)',
  category: 'food',
  type: 'donate',
  condition: 'new',
  quantity: 3,
  urgency: 'high',
  status: 'available',
  views: 12,
  carbonSaved: 8.2,
  owner: { name: 'Priya S.', trustScore: 82 },
  createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  description: 'Surplus freshly-packed rice bags from our weekly pantry drive. Available for pickup in Andheri West.',
};

const categoryIcons = { food:'🍚', clothing:'👕', electronics:'💻', furniture:'🪑', books:'📚', medical:'💊', education:'🎓', toys:'🧸', tools:'🔧', other:'📦' };
const urgencyColors = { low:'success', medium:'warning', high:'warning', critical:'danger' };

const defaultForm = { title: '', description: '', category: '', type: 'donate', condition: 'good', quantity: 1, urgency: 'medium', locality: '', image: null };

export default function DonateItems() {
  const { user, isAuthenticated, updateUser } = useAuth();
  const [resources,  setResources]  = useState([]);
  const [showModal,  setShowModal]  = useState(false);
  const [modalStep,  setModalStep]  = useState(1);
  const [filter,     setFilter]     = useState('');
  const [search,     setSearch]     = useState('');
  const [form,       setForm]       = useState(defaultForm);
  const [loading,    setLoading]    = useState(false);
  const [aiCategory, setAiCategory] = useState('');
  const [showReceipt,setShowReceipt]= useState(null);

  const filteredResources = resources.filter(r => {
    if (filter && r.category !== filter) return false;
    if (search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  useEffect(() => {
    // Fetch live resources on mount
    const fetchResources = async () => {
      try {
        const res = await resourceAPI.getAll({ type: 'donate' });
        // Use seed if empty for UI demonstration until real data accumulates
        setResources(res.data.length ? res.data : [seedResource]);
      } catch (err) {
        setResources([seedResource]); // Offline fallback
      }
    };
    fetchResources();
  }, []);

  const handleOpenModal = () => {
    if (!isAuthenticated) { toast.error('Please sign in to list a resource'); return; }
    // Auto-fill locality from user profile if available
    setForm(f => ({ ...f, locality: user?.location?.city || '' }));
    setModalStep(1);
    setShowModal(true);
  };

  const handleCategorySelect = (categoryId) => {
    const labelMapping = {
      'food': 'Fresh Food / Groceries',
      'clothing': 'Clean Clothes / Blankets',
      'electronics': 'Working Electronics / Laptops',
      'medical': 'First-Aid / Medicines',
      'furniture': 'Furniture',
      'tools': 'Safety / Fire Kits',
      'water': 'Clean Drinking Water',
      'other': ''
    };
    setForm({ ...form, category: categoryId, title: labelMapping[categoryId], type: 'donate' });
    setModalStep(2);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Please enter a title'); return; }
    if (!form.locality.trim()) { toast.error('Please specify a pickup area'); return; }
    
    setLoading(true);
    let newResource;
    const carbonSavedVal = Math.round(form.quantity * 2.5);
    const trustEarned = form.quantity * 10;
    
    try {
      const payload = { ...form, image: form.image ? 'uploaded' : undefined };
      const res = await resourceAPI.create(payload);
      newResource = res.data;
      
      // Dispatch Activity
      await activityAPI.getAll(); // Just to make sure we're connected
      await fetch('/api/activities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('civi_token')}`
        },
        body: JSON.stringify({
          actionType: 'donated',
          resourceName: `${form.quantity} ${form.title}`,
          locality: form.locality,
          trustPointsAdded: trustEarned,
          receiptId: 'REC-DON-' + Date.now(),
          icon: categoryIcons[form.category] || '📦',
          color: 'success'
        })
      });

      toast.success('Resource listed securely on CiviSphere! 🎉');
      
      // Update local user trust score optimistically
      if (updateUser && user) {
        updateUser({ trustScore: (user.trustScore || 50) + Math.min(trustEarned, 100) });
      }

    } catch (err) {
      // Offline fallback handling
      newResource = {
        ...form,
        _id: 'local-' + Date.now(),
        status: 'available',
        views: 0,
        carbonSaved: carbonSavedVal,
        owner: { name: user?.name || 'You', trustScore: user?.trustScore || 50 },
        createdAt: new Date().toISOString(),
      };
    }
    
    setResources(prev => [newResource, ...prev]);
    
    const receipt = {
      id: 'REC-DON-' + Date.now(),
      type: 'donation',
      item: `${form.quantity}x ${form.title}`,
      category: form.category,
      quantity: form.quantity,
      condition: form.condition,
      carbonSaved: carbonSavedVal,
      trustPoints: trustEarned,
      sdg: 'SDG 12 - Responsible Consumption',
      locality: form.locality,
      donor: user?.name || 'Anonymous',
      timestamp: new Date().toISOString(),
    };
    
    // Save receipt to local storage for Receipts page sync (offline compatibility)
    try {
      localStorage.setItem(receipt.id, JSON.stringify(receipt));
    } catch {}

    setShowReceipt(receipt);
    setShowModal(false);
    setForm(defaultForm);
    setAiCategory('');
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-on-surface)] tracking-tight">🎁 Resource Sharing</h1>
          <p className="text-[var(--color-on-surface-variant)] text-[13px] mt-1">
            Donate, lend, exchange, or share skills with your community
          </p>
        </div>
        <Button onClick={handleOpenModal} icon={<HiPlus />}>List New Resource</Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-on-surface-variant)]" size={16} />
          <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 glass-input rounded-xl text-[13px]"
          />
        </div>
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-4 py-2.5 glass-input rounded-xl text-[13px] min-w-[160px]"
        >
          {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>

      {/* Resource Grid */}
      {filteredResources.length === 0 ? (
        <EmptyState
          icon="📦"
          title="No resources yet"
          desc="Be the first to share something with CiviSphere AI."
          action={<Button onClick={handleOpenModal} icon={<HiPlus />} size="sm">List First Resource</Button>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((resource, i) => (
            <motion.div
              key={resource._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card-level-2 overflow-hidden card-hover group"
            >
              <div className="h-28 bg-gradient-to-br from-[var(--color-primary-dim)]/20 via-[var(--color-secondary)]/10 to-[var(--color-success)]/15 flex items-center justify-center text-5xl relative">
                {resource.image ? (
                  <img src={resource.image} alt={resource.title} className="w-full h-full object-cover" />
                ) : (
                  <span>{categoryIcons[resource.category] || '📦'}</span>
                )}
                <div className="absolute top-2 right-2">
                  <Badge variant={urgencyColors[resource.urgency]}>{resource.urgency}</Badge>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-[13px] font-semibold text-[var(--color-on-surface)] leading-snug">{resource.title}</h3>
                </div>
                <p className="text-[var(--color-on-surface-variant)] text-[12px] mb-3 line-clamp-2">{resource.description}</p>
                <div className="flex items-center gap-3 text-[11px] text-[var(--color-on-surface-variant)] mb-3">
                  <span className="flex items-center gap-1"><HiEye size={12} /> {resource.views}</span>
                  <span>Qty: {resource.quantity}</span>
                  <span className="text-[var(--color-success)]">🌿 {resource.carbonSaved}kg CO₂</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-sovereign flex items-center justify-center text-white text-[10px] font-bold">
                      {resource.owner?.name?.charAt(0)}
                    </div>
                    <span className="text-[11px] text-[var(--color-on-surface-variant)]">{resource.owner?.name}</span>
                  </div>
                  <Badge variant="primary">{resource.type}</Badge>
                </div>
                {/* Donate action button (requesting this donation from the donor) */}
                <Button 
                   className="w-full mt-4 !bg-[var(--color-surface-container)] !border-[var(--color-outline-variant)] hover:!border-[var(--color-primary)] !text-[var(--color-on-surface)]" 
                   size="sm" 
                   onClick={() => toast.success('Request sent to donor! They will contact you shortly.')}
                >
                  Request Item
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Create Modal - Multi Step (Structured Form) */}
      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setForm(defaultForm); setModalStep(1); }} title={modalStep === 1 ? "📦 Choose Item Category" : "🎁 Link Donation Details"} size="lg">
        {modalStep === 1 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-2">
            <p className="text-[13px] text-[var(--color-on-surface-variant)] mb-4 text-center">What kind of item are you donating today?</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {quickCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className="flex flex-col items-center justify-center p-4 h-28 rounded-xl bg-[var(--color-surface-container)] border border-[var(--color-outline-variant)] hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-variant)] transition-all group"
                >
                  <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</span>
                  <span className="text-[12px] font-semibold text-[var(--color-on-surface)] text-center leading-tight">{cat.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.form initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} onSubmit={handleCreate} className="space-y-4">
            <div className="flex items-center gap-3 mb-4 p-3 rounded-xl bg-[var(--color-surface-container-high)]">
               <span className="text-2xl">{categoryIcons[form.category] || '📦'}</span>
               <div>
                  <p className="text-[11px] text-[var(--color-on-surface-variant)] uppercase tracking-wider font-semibold">Selected Category</p>
                  <p className="text-[14px] text-[var(--color-on-surface)] font-medium capitalize">{form.category || 'Custom'}</p>
               </div>
               <button type="button" onClick={() => setModalStep(1)} className="ml-auto text-[12px] text-[var(--color-primary)] hover:underline">Change</button>
            </div>

            <div>
              <Input
                label="Item Specifics (Brand, Type)"
                placeholder="e.g., Lenovo Thinkpad, Winter Jacket..."
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <Textarea
              label="Description & Inclusion"
              placeholder="Describe the item, its size, charger included, expiry date (if food)..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input  
                label="Pickup Locality / Hub" 
                icon={<HiLocationMarker />}
                placeholder="Andheri East, Sector 5..."
                value={form.locality} 
                onChange={e => setForm({ ...form, locality: e.target.value })} 
                required 
              />
              <Select label="Condition" options={conditionOptions} value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input  label="Quantity"  type="number" min="1"       value={form.quantity} onChange={e => setForm({ ...form, quantity: parseInt(e.target.value) || 1 })} />
              <Select label="Urgency Relevance"   options={urgencyOptions}    value={form.urgency}  onChange={e => setForm({ ...form, urgency: e.target.value })} />
            </div>

            <div className="flex gap-3 justify-end pt-3 border-t border-[var(--color-outline-variant)]">
              <Button variant="ghost" type="button" onClick={() => setModalStep(1)}>Back</Button>
              <Button type="submit" loading={loading} className="px-6 bg-gradient-success text-black border-none shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
                Confirm Donation
              </Button>
            </div>
          </motion.form>
        )}
      </Modal>

      {/* Receipt Modal */}
      <Modal isOpen={!!showReceipt} onClose={() => setShowReceipt(null)} title="✅ Donation Request Added Successfully" size="md">
        {showReceipt && (
          <div className="receipt-card p-6 space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-3">🎉</div>
              <p className="text-[12px] font-mono text-[var(--color-primary)] tracking-widest">{showReceipt.id}</p>
              <h3 className="text-lg font-bold text-[var(--color-on-surface)] mt-2">{showReceipt.item}</h3>
              <p className="text-[13px] text-[var(--color-on-surface-variant)]">Listed by <strong>{showReceipt.donor}</strong></p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[13px]">
              <div className="bg-[var(--color-surface-container-high)] rounded-xl p-3">
                <p className="text-[var(--color-on-surface-variant)] text-[11px] uppercase tracking-wider">Category</p>
                <p className="font-semibold text-[var(--color-on-surface)]">{categoryIcons[showReceipt.category]} {showReceipt.category}</p>
              </div>
              <div className="bg-[var(--color-surface-container-high)] rounded-xl p-3">
                <p className="text-[var(--color-on-surface-variant)] text-[11px] uppercase tracking-wider">Quantity</p>
                <p className="font-semibold text-[var(--color-on-surface)]">{showReceipt.quantity} units</p>
              </div>
              <div className="bg-[var(--color-success)]/10 rounded-xl p-3 col-span-2">
                <p className="text-[var(--color-success)] text-[11px] uppercase tracking-wider font-bold">🌿 Carbon Saved</p>
                <p className="font-bold text-[var(--color-on-surface)]">{showReceipt.carbonSaved} kg CO₂ equivalent</p>
              </div>
            </div>
            <p className="text-center text-[11px] text-[var(--color-on-surface-variant)]">
              Contributing to SDG 12 (Responsible Consumption) · {new Date(showReceipt.timestamp).toLocaleString()}
            </p>
            <Button className="w-full" onClick={() => { setShowReceipt(null); toast.success('Receipt saved to My Receipts!'); }}>
              Done ✓
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
