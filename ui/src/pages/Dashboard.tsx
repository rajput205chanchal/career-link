import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/apiClient';
import { LogOut, Plus, Search, LayoutGrid } from 'lucide-react';
import KanbanBoard from '../components/KanbanBoard';
import AddApplicationModal from '../components/AddApplicationModal';
import ApplicationDetailModal from '../components/ApplicationDetailModal';
import { toast } from 'react-toastify';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [search, setSearch] = useState('');
  const queryClient = useQueryClient();

  const { data: applications, isLoading } = useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const { data } = await apiClient.get('/applications');
      return data.data;
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { data } = await apiClient.put(`/applications/${id}`, { status });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
    onError: () => {
      toast.error('Something went wrong. Please try again.');
    },
  });

  const filteredApplications =
    applications?.filter((app: any) =>
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase())
    ) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white flex flex-col">
      
      {/* HEADER */}
      <header className="border-b border-slate-800/60 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Left */}
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              <LayoutGrid className="text-white w-6 h-6" />
            </div>

            <div>
              <h1 className="font-semibold text-lg">
                {getGreeting()}, {user?.name?.split(' ')[0]} 👋
              </h1>
              <p className="text-xs text-slate-400">
                Let’s keep your momentum going
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-10">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition" />
              <input
                type="text"
                placeholder="Search company or role…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-950/70 border border-slate-800 rounded-xl py-2 pl-10 pr-4 
                focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none 
                transition placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 pr-4 border-r border-slate-800">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-slate-500">{user?.email}</p>
              </div>

              <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                <span className="text-blue-400 font-bold">
                  {user?.name?.charAt(0)}
                </span>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 p-6 max-w-[1600px] mx-auto w-full">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Your journey</h2>
            <p className="text-slate-400 mt-1">
              Track, manage, and win your opportunities
            </p>

            {!isLoading && (
              <p className="text-xs text-slate-500 mt-2">
                {filteredApplications.length} applications
              </p>
            )}
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 
            px-5 py-2.5 rounded-xl font-medium transition-all 
            shadow-lg shadow-blue-600/30 hover:shadow-xl active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Add Application ✨
          </button>
        </div>

        {/* CONTENT */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-[600px] bg-slate-900/40 rounded-2xl animate-pulse border border-slate-800/50 p-4 space-y-3"
              >
                <div className="h-4 w-24 bg-slate-700 rounded"></div>
                <div className="h-3 w-32 bg-slate-800 rounded"></div>
                <div className="flex-1 bg-slate-800/40 rounded-xl"></div>
              </div>
            ))}
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-5xl mb-4">📭</div>
            <h3 className="text-lg font-semibold mb-2">
              No applications yet
            </h3>
            <p className="text-slate-400 mb-6 max-w-sm">
              Start tracking your job journey. Small steps lead to big wins.
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-xl"
            >
              Add your first application
            </button>
          </div>
        ) : (
          <KanbanBoard
            applications={filteredApplications}
            onStatusChange={(id: string, status: string) =>
              updateStatusMutation.mutate({ id, status })
            }
            onCardClick={(app: any) => setSelectedApplication(app)}
          />
        )}
      </main>

      {/* MODALS */}
      {isModalOpen && (
        <AddApplicationModal
          onClose={() => setIsModalOpen(false)}
          onSuccess={() => {
            queryClient.invalidateQueries({ queryKey: ['applications'] });
            setIsModalOpen(false);
          }}
        />
      )}

      {selectedApplication && (
        <ApplicationDetailModal
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;