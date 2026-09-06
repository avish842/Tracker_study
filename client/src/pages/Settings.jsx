import { useState, useEffect } from 'react';
import { settingsApi } from '../services/api';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { useSettingsContext } from '../context/SettingsContext';
import { Save, Eye, EyeOff, LayoutTemplate, Target } from 'lucide-react';

export default function Settings() {
  const { globalSettings, updateGlobalSettings } = useSettingsContext();
  const [settings, setSettings] = useState({ 
    targetScore: 65, targetAIR: 500, studyGoalHours: 8, darkMode: false, gateDate: '2027-02-07',
    siteName: 'GATE Command Center', showGoals: true 
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    settingsApi.get().then(r => { setSettings(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await settingsApi.update(settings);
      updateGlobalSettings(settings);
      addToast('Settings saved!', 'success');
    } catch { addToast('Failed to save', 'error'); }
    finally { setSaving(false); }
  };

  if (loading) return (
    <div className="p-6 space-y-4">
      {[...Array(5)].map((_, i) => <div key={i} className="skeleton h-16 rounded-2xl" />)}
    </div>
  );

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24 lg:pb-6 max-w-2xl mx-auto">
      <h1 className="page-title">Settings</h1>

      {/* Customization */}
      <div className="card space-y-5">
        <h2 className="section-title flex items-center gap-2"><LayoutTemplate size={18} className="text-primary-600" /> App Customization</h2>
        <div className="space-y-4">
          <div>
            <label className="label">Site Name</label>
            <input type="text" className="input" value={settings.siteName || ''}
              onChange={e => setSettings(s => ({ ...s, siteName: e.target.value }))} />
            <p className="text-xs text-slate-500 mt-1">This will change the title displayed in the sidebar and navbar.</p>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <div className="font-medium text-sm text-slate-800">Show GATE Goals</div>
              <div className="text-xs text-slate-500">Display your target score and rank on the dashboard</div>
            </div>
            <button
              onClick={() => setSettings(s => ({ ...s, showGoals: !s.showGoals }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                settings.showGoals ? 'bg-primary-600' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  settings.showGoals ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="card space-y-5">
        <h2 className="section-title flex items-center gap-2"><Target size={18} className="text-primary-600" /> GATE Goals</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">GATE Exam Date</label>
            <input type="date" className="input" value={settings.gateDate?.split('T')[0] || '2027-02-07'}
              onChange={e => setSettings(s => ({ ...s, gateDate: e.target.value }))} />
          </div>
          <div>
            <label className="label">Daily Study Goal (hours)</label>
            <input type="number" min="1" max="16" step="0.5" className="input" value={settings.studyGoalHours}
              onChange={e => setSettings(s => ({ ...s, studyGoalHours: Number(e.target.value) }))} />
          </div>
          <div>
            <label className="label">Target Score (/100)</label>
            <input type="number" min="1" max="100" className="input" value={settings.targetScore}
              onChange={e => setSettings(s => ({ ...s, targetScore: Number(e.target.value) }))} />
          </div>
          <div>
            <label className="label">Target AIR</label>
            <input type="number" min="1" className="input" value={settings.targetAIR}
              onChange={e => setSettings(s => ({ ...s, targetAIR: Number(e.target.value) }))} />
          </div>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2 w-full justify-center">
          <Save size={16} /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* Info */}
      <div className="card bg-primary-50 border-primary-100 text-sm text-primary-700 space-y-1">
        <div className="font-semibold mb-2">📋 Credentials Required</div>
        <div>• <code className="bg-white/60 px-1 rounded">MONGODB_URI</code> — MongoDB connection string</div>
        <div>• <code className="bg-white/60 px-1 rounded">PORT</code> — Backend port (default: 5000)</div>
        <div className="mt-2 text-xs text-primary-600">Configure these in <code>server/.env</code></div>
      </div>
    </div>
  );
}
