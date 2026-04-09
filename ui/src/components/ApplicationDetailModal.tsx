import React, { useState } from 'react';
import {
  X, Calendar, MapPin, DollarSign, Briefcase,
  Trash2, Save, Copy, Check, Sparkles, ExternalLink
} from 'lucide-react';
import apiClient from '../api/apiClient';
import { toast } from 'react-toastify';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface Props {
  application: any;
  onClose: () => void;
}

const ApplicationDetailModal: React.FC<Props> = ({ application, onClose }) => {
  const [formData, setFormData] = useState({ ...application });
  const [isEditing, setIsEditing] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const updateMutation = useMutation({
    mutationFn: async (newData: any) => {
      const { data } = await apiClient.put(`/applications/${application._id}`, newData);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      setIsEditing(false);
      toast.success('Changes saved ✨');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await apiClient.delete(`/applications/${application._id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      onClose();
      toast.success('Application removed');
    },
  });

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
    toast.info('Copied');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col 
        bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950
        border border-slate-800/60 rounded-3xl shadow-2xl overflow-hidden">

        {/* HEADER */}
        <div className="p-6 border-b border-slate-800/60 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
              <Briefcase className="w-5 h-5" />
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                {isEditing ? 'Editing application' : application.role}
              </h2>
              <p className="text-sm text-slate-400">{application.company}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-slate-800/70 hover:bg-slate-700 rounded-lg text-sm transition"
              >
                Edit
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-white rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="p-6 overflow-y-auto space-y-8">

          {/* GRID */}
          <div className="grid md:grid-cols-2 gap-6">

            <div className="space-y-4">
              <DetailItem
                icon={<MapPin className="w-4 h-4" />}
                label="Location"
                value={formData.location || 'Not specified'}
                isEditing={isEditing}
                onChange={(v: string) => setFormData({ ...formData, location: v })}
              />

              <DetailItem
                icon={<DollarSign className="w-4 h-4" />}
                label="Salary"
                value={formData.salaryRange || 'Not specified'}
                isEditing={isEditing}
                onChange={(v: string) => setFormData({ ...formData, salaryRange: v })}
              />

              <DetailItem
                icon={<Calendar className="w-4 h-4" />}
                label="Applied"
                value={new Date(application.dateApplied).toLocaleDateString()}
              />
            </div>

            <div className="space-y-4">

              <div>
                <span className="text-xs text-slate-500 font-medium">Status</span>

                <select
                  disabled={!isEditing}
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="mt-1 w-full bg-slate-950/70 border border-slate-800 rounded-xl py-2 px-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option>Applied</option>
                  <option>Phone Screen</option>
                  <option>Interview</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>
              </div>

              {application.jdLink && (
                <a
                  href={application.jdLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  View job description
                </a>
              )}
            </div>
          </div>

          {/* SKILLS */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-3">
              Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {formData.skills.map((skill: string, i: number) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full border border-blue-500/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* AI SUGGESTIONS */}
          {application.resumeSuggestions?.length > 0 && (
            <div className="p-5 rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5 space-y-4">

              <h3 className="text-sm font-semibold text-amber-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI Suggestions
              </h3>

              {application.resumeSuggestions.map((s: string, i: number) => (
                <div
                  key={i}
                  className="relative bg-slate-950/40 hover:bg-slate-950 p-4 rounded-xl border border-slate-800/50 transition"
                >
                  <p className="text-sm text-slate-400 pr-10 italic">
                    "{s}"
                  </p>

                  <button
                    onClick={() => handleCopy(s, i)}
                    className="absolute top-3 right-3 p-2 rounded-lg hover:bg-blue-500/10"
                  >
                    {copiedIndex === i ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-500" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* NOTES */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-2">
              Notes
            </h3>

            {isEditing ? (
              <textarea
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                className="w-full h-32 bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-blue-500"
              />
            ) : (
              <div className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 text-sm text-slate-400">
                {application.notes || 'No notes yet.'}
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-6 border-t border-slate-800/60 flex justify-between items-center">

          <button
            onClick={() => {
              if (window.confirm('Delete this application?')) {
                deleteMutation.mutate();
              }
            }}
            className="flex items-center gap-2 text-rose-500 hover:text-rose-400 text-sm"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>

          {isEditing && (
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsEditing(false);
                  setFormData({ ...application });
                }}
                className="text-slate-400 hover:text-white text-sm"
              >
                Cancel
              </button>

              <button
                onClick={() => updateMutation.mutate(formData)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-2.5 rounded-xl text-sm shadow-lg shadow-blue-600/30"
              >
                <Save className="w-4 h-4" />
                Save ✨
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* REUSABLE DETAIL ITEM */
const DetailItem = ({ icon, label, value, isEditing, onChange }: any) => (
  <div>
    <span className="text-xs text-slate-500">{label}</span>

    <div className="mt-1 flex items-center gap-3 bg-slate-950/70 border border-slate-800 rounded-xl px-3 py-2">
      <span className="text-slate-600">{icon}</span>

      {isEditing ? (
        <input
          value={value === 'Not specified' ? '' : value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-transparent w-full outline-none text-sm"
        />
      ) : (
        <span className="text-sm text-slate-300">{value}</span>
      )}
    </div>
  </div>
);

export default ApplicationDetailModal;