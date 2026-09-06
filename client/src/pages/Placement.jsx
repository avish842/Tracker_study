import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { companyApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { getStatusColor, formatDate, formatDateInput, daysFromNow } from '../utils/helpers';
import { useDebounce } from '../hooks/useDebounce';
import { Plus, Search, Edit2, Trash2, ExternalLink, X, Briefcase, Building2, MapPin, DollarSign, ChevronDown, FileJson } from 'lucide-react';

const STATUSES = ['Wishlist', 'Applied', 'OA', 'Interview', 'HR', 'Selected', 'Rejected'];
const DEFAULT_FORM = {
  company: '', role: '', ctc: '', location: '', link: '',
  jobId: '', deadline: '', appliedDate: '', oaDate: '', interviewDate: '',
  status: 'Wishlist', referral: false, notes: ''
};

function StatusBadge({ status }) {
  return <span className={`badge ${getStatusColor(status)}`}>{status}</span>;
}

function Drawer({ company, onClose, onEdit, onDelete }) {
  if (!company) return null;
  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-50 flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <div className="flex-1 bg-black/30 backdrop-blur-sm" onClick={onClose} />
        <motion.div
          className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl overflow-y-auto"
          initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <div className="p-5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
            <div>
              <h2 className="font-bold text-lg">{company.company}</h2>
              <p className="text-sm text-slate-500">{company.role}</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100"><X size={18} /></button>
          </div>
          <div className="p-5 space-y-4 flex-1">
            <StatusBadge status={company.status} />
            <div className="grid grid-cols-2 gap-3 text-sm">
              {company.jobId && <div><span className="text-slate-500">Job ID</span><div className="font-semibold">{company.jobId}</div></div>}
              {company.ctc && <div><span className="text-slate-500">CTC</span><div className="font-semibold">{company.ctc}</div></div>}
              {company.location && <div><span className="text-slate-500">Location</span><div className="font-semibold">{company.location}</div></div>}
              {company.deadline && <div><span className="text-slate-500">Deadline</span><div className="font-semibold text-danger-600">{formatDate(company.deadline)} ({daysFromNow(company.deadline)})</div></div>}
              {company.appliedDate && <div><span className="text-slate-500">Applied</span><div className="font-semibold">{formatDate(company.appliedDate)}</div></div>}
              {company.oaDate && <div><span className="text-slate-500">OA Date</span><div className="font-semibold text-warning-600">{formatDate(company.oaDate)} ({daysFromNow(company.oaDate)})</div></div>}
              {company.interviewDate && <div><span className="text-slate-500">Interview</span><div className="font-semibold text-success-600">{formatDate(company.interviewDate)} ({daysFromNow(company.interviewDate)})</div></div>}
              <div><span className="text-slate-500">Referral</span><div className="font-semibold">{company.referral ? '✅ Yes' : 'No'}</div></div>
            </div>
            {company.link && (
              <a href={company.link} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium">
                <ExternalLink size={14} /> Application Link
              </a>
            )}
            {company.notes && (
              <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600">{company.notes}</div>
            )}
          </div>
          <div className="p-5 border-t border-slate-100 flex gap-3">
            <button onClick={onEdit} className="btn-primary flex-1 flex items-center justify-center gap-2"><Edit2 size={14} /> Edit</button>
            <button onClick={onDelete} className="btn-danger flex items-center justify-center gap-2"><Trash2 size={14} /></button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Placement() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [delConfirm, setDelConfirm] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const debouncedSearch = useDebounce(search);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importText, setImportText] = useState('');
  const { addToast } = useToast();

  const load = async () => {
    try {
      const r = await companyApi.getAll({ status: filterStatus, search: debouncedSearch });
      setCompanies(r.data);
    } catch { addToast('Failed to load', 'error'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [filterStatus, debouncedSearch]);

  const openAdd = () => { setEditItem(null); setForm(DEFAULT_FORM); setShowModal(true); };
  const openEdit = (c) => {
    setEditItem(c);
    setForm({ company: c.company, role: c.role, ctc: c.ctc, location: c.location, link: c.link, jobId: c.jobId, deadline: formatDateInput(c.deadline), appliedDate: formatDateInput(c.appliedDate), oaDate: formatDateInput(c.oaDate), interviewDate: formatDateInput(c.interviewDate), status: c.status, referral: c.referral, notes: c.notes });
    setSelectedCompany(null);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) { await companyApi.update(editItem._id, form); addToast('Updated!', 'success'); }
      else { await companyApi.create(form); addToast('Company added!', 'success'); }
      setShowModal(false); load();
    } catch { addToast('Failed to save', 'error'); }
  };

  const handleDelete = async () => {
    try {
      await companyApi.delete(delConfirm);
      setDelConfirm(null); setSelectedCompany(null);
      addToast('Deleted', 'success'); load();
    } catch { addToast('Failed to delete', 'error'); }
  };

  const handleImport = async (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(importText);
      const mappedForm = {
        company: parsed.companyName || '',
        role: parsed.role || '',
        ctc: parsed.ctc || '',
        location: parsed.location || '',
        link: parsed.applicationLink || '',
        jobId: parsed.jobId || '',
        deadline: parsed.deadline ? formatDateInput(parsed.deadline) : '',
        appliedDate: parsed.appliedDate ? formatDateInput(parsed.appliedDate) : '',
        oaDate: parsed.oaDate ? formatDateInput(parsed.oaDate) : '',
        interviewDate: parsed.interviewDate ? formatDateInput(parsed.interviewDate) : '',
        status: STATUSES.includes(parsed.status) ? parsed.status : 'Wishlist',
        referral: !!parsed.gotReferral,
        notes: parsed.notes || ''
      };
      
      // Optionally append extra fields to notes
      let extraNotes = [];
      if (parsed.workMode) extraNotes.push(`Mode: ${parsed.workMode}`);
      if (parsed.jobType) extraNotes.push(`Type: ${parsed.jobType}`);
      if (parsed.referrerName) extraNotes.push(`Referrer: ${parsed.referrerName}`);
      if (parsed.priority) extraNotes.push(`Priority: ${parsed.priority}`);
      
      if (extraNotes.length > 0) {
        mappedForm.notes = mappedForm.notes ? `${mappedForm.notes}\n\n[Imported Details]\n${extraNotes.join('\n')}` : `[Imported Details]\n${extraNotes.join('\n')}`;
      }

      await companyApi.create(mappedForm);
      addToast('Company imported successfully!', 'success');
      setShowImportModal(false);
      setImportText('');
      load();
    } catch (err) {
      addToast('Invalid JSON format or missing required fields', 'error');
    }
  };

  const stats = {
    total: companies.length,
    applied: companies.filter(c => ['Applied', 'OA', 'Interview', 'HR', 'Selected'].includes(c.status)).length,
    oa: companies.filter(c => ['OA', 'Interview', 'HR', 'Selected'].includes(c.status)).length,
    interview: companies.filter(c => ['Interview', 'HR', 'Selected'].includes(c.status)).length,
    offers: companies.filter(c => c.status === 'Selected').length,
  };

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="page-title">Placement Tracker</h1>
        <div className="flex gap-2">
          <button onClick={() => setShowImportModal(true)} className="btn-secondary flex items-center gap-2"><FileJson size={16} /> Import JSON</button>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={16} /> Add Company</button>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'slate' },
          { label: 'Applied', value: stats.applied, color: 'primary' },
          { label: 'OA', value: stats.oa, color: 'warning' },
          { label: 'Interview', value: stats.interview, color: 'purple' },
          { label: 'Offers 🎉', value: stats.offers, color: 'success' },
        ].map(s => (
          <div key={s.label} className={`card text-center ${s.color === 'success' && s.value > 0 ? 'bg-success-50 border-success-100' : ''}`}>
            <div className={`text-2xl font-bold text-${s.color === 'slate' ? 'slate' : s.color}-600`}>{s.value}</div>
            <div className="text-xs text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input pl-9 text-sm" placeholder="Search companies..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input w-auto text-sm" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Company List - Cards on mobile, table on desktop */}
      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-2xl" />)}</div>
      ) : companies.length === 0 ? (
        <div className="card text-center py-16 text-slate-400">
          <Briefcase size={40} className="mx-auto mb-3 opacity-30" />
          <p>No companies tracked yet</p>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="card hidden md:block overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500 text-xs border-b border-slate-100">
                    <th className="pb-3 pr-4 font-semibold">Company</th>
                    <th className="pb-3 pr-4 font-semibold">Role</th>
                    <th className="pb-3 pr-4 font-semibold">Job ID</th>
                    <th className="pb-3 pr-4 font-semibold">CTC</th>
                    <th className="pb-3 pr-4 font-semibold">Location</th>
                    <th className="pb-3 pr-4 font-semibold">Deadline</th>
                    <th className="pb-3 pr-4 font-semibold">OA Date</th>
                    <th className="pb-3 pr-4 font-semibold">Interview</th>
                    <th className="pb-3 pr-4 font-semibold">Status</th>
                    <th className="pb-3 font-semibold">Ref</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {companies.map((c, i) => (
                    <motion.tr key={c._id}
                      className="hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => setSelectedCompany(c)}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    >
                      <td className="py-3 pr-4 font-semibold text-slate-800">{c.company}</td>
                      <td className="py-3 pr-4 text-slate-600 max-w-[120px] truncate">{c.role || '—'}</td>
                      <td className="py-3 pr-4 text-slate-600 text-xs font-mono">{c.jobId || '—'}</td>
                      <td className="py-3 pr-4 text-slate-600">{c.ctc || '—'}</td>
                      <td className="py-3 pr-4 text-slate-600">{c.location || '—'}</td>
                      <td className="py-3 pr-4 text-xs text-danger-500">{c.deadline ? `${formatDate(c.deadline)}` : '—'}</td>
                      <td className="py-3 pr-4 text-xs text-slate-500">{c.oaDate ? `${formatDate(c.oaDate)}` : '—'}</td>
                      <td className="py-3 pr-4 text-xs text-slate-500">{c.interviewDate ? `${formatDate(c.interviewDate)}` : '—'}</td>
                      <td className="py-3 pr-4"><StatusBadge status={c.status} /></td>
                      <td className="py-3">{c.referral ? '✅' : '—'}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {companies.map((c, i) => (
              <motion.div key={c._id} className="card cursor-pointer"
                onClick={() => setSelectedCompany(c)}
                initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-800">{c.company}</div>
                    <div className="text-sm text-slate-500">{c.role || 'No role specified'}</div>
                  </div>
                  <StatusBadge status={c.status} />
                </div>
                <div className="flex gap-3 mt-2 text-xs text-slate-400">
                  {c.ctc && <span>💰 {c.ctc}</span>}
                  {c.location && <span>📍 {c.location}</span>}
                  {c.deadline && <span className="text-danger-500">⏳ {daysFromNow(c.deadline)}</span>}
                  {c.oaDate && <span>📝 OA: {daysFromNow(c.oaDate)}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* Drawer */}
      {selectedCompany && (
        <Drawer
          company={selectedCompany}
          onClose={() => setSelectedCompany(null)}
          onEdit={() => openEdit(selectedCompany)}
          onDelete={() => { setDelConfirm(selectedCompany._id); }}
        />
      )}

      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editItem ? 'Edit Company' : 'Add Company'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Company Name *</label>
              <input className="input" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} required placeholder="e.g. Google" />
            </div>
            <div>
              <label className="label">Role</label>
              <input className="input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} placeholder="e.g. SDE-1" />
            </div>
            <div>
              <label className="label">CTC</label>
              <input className="input" value={form.ctc} onChange={e => setForm(f => ({ ...f, ctc: e.target.value }))} placeholder="e.g. 20 LPA" />
            </div>
            <div>
              <label className="label">Location</label>
              <input className="input" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} placeholder="e.g. Bangalore" />
            </div>
            <div>
              <label className="label">Job ID</label>
              <input className="input" value={form.jobId} onChange={e => setForm(f => ({ ...f, jobId: e.target.value }))} placeholder="e.g. REQ-123" />
            </div>
            <div className="col-span-2">
              <label className="label">Application Link</label>
              <input type="url" className="input" value={form.link} onChange={e => setForm(f => ({ ...f, link: e.target.value }))} placeholder="https://..." />
            </div>
            <div>
              <label className="label">Deadline</label>
              <input type="date" className="input" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} />
            </div>
            <div>
              <label className="label">Applied Date</label>
              <input type="date" className="input" value={form.appliedDate} onChange={e => setForm(f => ({ ...f, appliedDate: e.target.value }))} />
            </div>
            <div>
              <label className="label">OA Date</label>
              <input type="date" className="input" value={form.oaDate} onChange={e => setForm(f => ({ ...f, oaDate: e.target.value }))} />
            </div>
            <div>
              <label className="label">Interview Date</label>
              <input type="date" className="input" value={form.interviewDate} onChange={e => setForm(f => ({ ...f, interviewDate: e.target.value }))} />
            </div>
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" id="referral" checked={form.referral} onChange={e => setForm(f => ({ ...f, referral: e.target.checked }))} className="w-4 h-4 rounded accent-primary-600" />
            <label htmlFor="referral" className="text-sm font-medium text-slate-700">Got Referral</label>
          </div>
          <div>
            <label className="label">Notes</label>
            <textarea className="input resize-none h-20" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-1">{editItem ? 'Update' : 'Add Company'}</button>
            <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!delConfirm} title="Delete Company" message="Are you sure?" onConfirm={handleDelete} onCancel={() => setDelConfirm(null)} danger />

      <Modal isOpen={showImportModal} onClose={() => setShowImportModal(false)} title="Import Company via JSON" size="lg">
        <form onSubmit={handleImport} className="space-y-4">
          <p className="text-sm text-slate-500">Paste your JSON object here. Fields will automatically map to the company record.</p>
          <textarea 
            className="input font-mono text-xs p-4 h-64 resize-y leading-relaxed bg-slate-50" 
            value={importText} 
            onChange={e => setImportText(e.target.value)}
            placeholder={`{\n  "companyName": "Google",\n  "role": "SDE-1",\n  "ctc": "30 LPA",\n  "status": "Applied"\n}`}
            required
          />
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-1">Import Data</button>
            <button type="button" onClick={() => setShowImportModal(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
