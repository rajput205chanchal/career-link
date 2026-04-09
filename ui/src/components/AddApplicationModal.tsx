import React, { useState } from 'react';
import { X, Sparkles, Loader2, Save, FileText, MapPin, DollarSign, Briefcase } from 'lucide-react';
import apiClient from '../api/apiClient';
import { toast } from 'react-toastify';

interface AddApplicationModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

const AddApplicationModal: React.FC<AddApplicationModalProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState(1); // 1: Paste JD, 2: Review & Edit
  const [jdText, setJdText] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<any>({
    company: '',
    role: '',
    jdLink: '',
    location: '',
    salaryRange: '',
    skills: [],
    niceToHave: [],
    seniority: '',
    notes: '',
    status: 'Applied',
    resumeSuggestions: []
  });

  const handleParse = async () => {
    if (!jdText.trim()) return toast.error('Please paste a job description');
    
    setLoading(true);
    try {
      const { data } = await apiClient.post('/applications/parse', { jdText });
      if (data.success) {
        setFormData({
          ...formData,
          ...data.data,
          jdText // Keep original JD text
        });
        setStep(2);
        toast.success('AI successfully parsed the job details!');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'AI parsing failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { data } = await apiClient.post('/applications', formData);
      if (data.success) {
        toast.success('Application saved successfully!');
        onSuccess();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
              <Plus className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold">Add New Application</h2>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {step === 1 ? (
            <div className="space-y-6">
              <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex gap-4">
                <div className="p-2 h-fit bg-blue-500/10 rounded-lg text-blue-500">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-100 italic">AI-Powered Parsing</h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Paste the job description below. Our AI will automatically extract details like company name, role, skills, and even generate resume bullet points for you.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Job Description</label>
                <textarea 
                  className="w-full h-64 bg-slate-950 border border-slate-800 rounded-xl p-4 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none text-sm text-slate-300"
                  placeholder="Paste the full JD content here..."
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                />
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={handleParse}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Sparkles className="w-5 h-5" />
                  )}
                  {loading ? 'Analyzing with Gemini AI...' : 'Parse Job Description'}
                </button>
                <button 
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium transition-all"
                >
                  Manual Entry
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Company Name</label>
                  <div className="relative group">
                    <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-slate-600 group-focus-within:text-blue-500" />
                    <input 
                      type="text" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Role Title</label>
                  <div className="relative group">
                    <FileText className="absolute left-3 top-2.5 w-4 h-4 text-slate-600 group-focus-within:text-blue-500" />
                    <input 
                      type="text" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Location</label>
                  <div className="relative group">
                    <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-600 group-focus-within:text-blue-500" />
                    <input 
                      type="text" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Salary Range</label>
                  <div className="relative group">
                    <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-slate-600 group-focus-within:text-blue-500" />
                    <input 
                      type="text" 
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                      value={formData.salaryRange}
                      onChange={(e) => setFormData({...formData, salaryRange: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Required Skills (Comma separated)</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                  value={formData.skills.join(', ')}
                  onChange={(e) => setFormData({...formData, skills: e.target.value.split(',').map((s: string) => s.trim())})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Notes / Notes</label>
                <textarea 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 px-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none h-20 resize-none"
                  placeholder="Additional notes about this application..."
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                />
              </div>

              {formData.resumeSuggestions.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-amber-500 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> AI Resume Suggestions
                  </h4>
                  <div className="space-y-2">
                    {formData.resumeSuggestions.map((s: string, i: number) => (
                      <div key={i} className="bg-slate-950/50 border border-slate-800 p-3 rounded-lg text-xs italic text-slate-400">
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <button 
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                  Save Application
                </button>
                <button 
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium transition-all"
                >
                  Back to JD
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import { Plus } from 'lucide-react';

export default AddApplicationModal;
