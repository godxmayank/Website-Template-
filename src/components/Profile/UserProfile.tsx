
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, User, Calendar, Settings, ShieldCheck, Mail, Phone, 
  Clock, MapPin, LogOut, ChevronRight, Edit2, Save,
  CheckCircle2, CreditCard, Bell, Heart, Loader2
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { userService } from '../../services/userService';
import { appointmentService } from '../../services/appointmentService';
import { UserProfile as UserProfileType, Appointment } from '../../types';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UserProfile({ isOpen, onClose }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'appointments' | 'settings'>('info');
  const [profile, setProfile] = useState<UserProfileType | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<UserProfileType>>({});
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [saving, setSaving] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [appEditData, setAppEditData] = useState({ date: '', time: '' });
  const [appSubTab, setAppSubTab] = useState<'upcoming' | 'history'>('upcoming');

  useEffect(() => {
    if (isOpen) {
      const data = userService.getProfile();
      setProfile(data);
      setEditForm(data);
      setAppointments(appointmentService.getAppointments());
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleSave = async () => {
    setSaving(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    const updated = userService.updateProfile(editForm);
    setProfile(updated);
    setIsEditing(false);
    setSaving(false);
  };

  const handleCancelApp = (id: string) => {
    if (window.confirm('Cancel this session?')) {
      appointmentService.cancelAppointment(id);
      setAppointments(appointmentService.getAppointments());
    }
  };

  const handleRescheduleApp = (app: Appointment) => {
    setEditingAppId(app.id);
    setAppEditData({ date: app.date, time: app.time });
  };

  const handleConfirmReschedule = (id: string) => {
    if (appEditData.date && appEditData.time) {
      appointmentService.rescheduleAppointment(id, appEditData.date, appEditData.time);
      setAppointments(appointmentService.getAppointments());
      setEditingAppId(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'cancelled': return 'text-red-500 bg-red-500/10 border-red-500/20';
      default: return 'text-stone-500 bg-stone-500/10 border-stone-500/20';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-0 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            aria-hidden="true"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            className="relative w-full max-w-4xl h-full md:h-[85vh] bg-[#141412] md:rounded-3xl shadow-2xl overflow-hidden border border-stone-800 flex flex-col md:flex-row"
          >
            {/* Sidebar Navigation */}
            <aside className="w-full md:w-72 bg-[#0a0a0a] border-b md:border-b-0 md:border-r border-stone-800 p-6 flex flex-col justify-between">
              <div>
                <button onClick={onClose} className="mb-8 p-2 text-stone-500 hover:text-stone-100 transition-colors md:hidden">
                  <X size={24} />
                </button>
                
                <div className="flex items-center gap-4 mb-10 px-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-900 p-[1px]">
                    <div className="w-full h-full rounded-2xl bg-[#0a0a0a] flex items-center justify-center">
                      <User size={28} className="text-amber-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-stone-100 font-serif italic text-lg leading-tight">{profile?.name.split(' ')[0]}'s Profile</h3>
                    <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">Standard Member</p>
                  </div>
                </div>

                <nav className="space-y-1">
                  {[
                    { id: 'info', label: 'Account Info', icon: User },
                    { id: 'appointments', label: 'My Sessions', icon: Calendar },
                    { id: 'settings', label: 'Settings', icon: Settings },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                        activeTab === tab.id 
                          ? "bg-amber-600 text-stone-950 shadow-lg shadow-amber-900/20" 
                          : "text-stone-500 hover:text-stone-100 hover:bg-stone-900"
                      )}
                    >
                      <tab.icon size={16} />
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="mt-auto hidden md:block pt-6 border-t border-stone-900">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-stone-600 hover:text-red-500 transition-colors text-[10px] uppercase tracking-widest font-bold">
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden bg-[#141412]">
              <header className="p-8 border-b border-stone-800 flex justify-between items-center bg-[#141412]/50 backdrop-blur-md sticky top-0 z-10">
                <div>
                  <h2 className="text-3xl font-serif text-stone-100 italic">
                    {activeTab === 'info' && 'Personal Information'}
                    {activeTab === 'appointments' && 'Appointment History'}
                    {activeTab === 'settings' && 'Account Settings'}
                  </h2>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mt-1">
                    {activeTab === 'info' && 'Manage your verified clinical identity'}
                    {activeTab === 'appointments' && 'Review past and upcoming medical sessions'}
                    {activeTab === 'settings' && 'Preference management for your wellness journey'}
                  </p>
                </div>
                <button 
                  onClick={onClose}
                  className="hidden md:flex p-2 text-stone-500 hover:text-amber-500 hover:bg-stone-900 rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </header>

              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                {activeTab === 'info' && (
                  <div className="max-w-xl space-y-10">
                    <section className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-stone-500">Essential Data</h4>
                        <button 
                          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                          disabled={saving}
                          className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-amber-500 hover:text-amber-400 disabled:opacity-50"
                        >
                          {saving ? <Loader2 size={12} className="animate-spin" /> : (isEditing ? <Save size={12} /> : <Edit2 size={12} />)}
                          {isEditing ? 'Save Changes' : 'Edit Details'}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                          { id: 'name', label: 'Full Name', icon: User, type: 'text' },
                          { id: 'phone', label: 'Phone Number', icon: Phone, type: 'tel' },
                          { id: 'email', label: 'Email Address', icon: Mail, type: 'email' },
                        ].map((field) => (
                          <div key={field.id} className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-stone-600 font-black flex items-center gap-2">
                              <field.icon size={10} className="text-amber-900" />
                              {field.label}
                            </label>
                            {isEditing ? (
                              <input 
                                type={field.type}
                                value={(editForm as any)[field.id]}
                                onChange={(e) => setEditForm(prev => ({ ...prev, [field.id]: e.target.value }))}
                                className="w-full bg-stone-900 border border-stone-800 p-3 rounded-xl text-stone-100 text-sm focus:border-amber-600 outline-none transition-colors"
                              />
                            ) : (
                              <div className="p-3 bg-stone-900/30 border border-stone-800 rounded-xl text-stone-400 text-sm font-medium">
                                {(profile as any)?.[field.id] || 'Not specified'}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="pt-10 border-t border-stone-900 space-y-6">
                      <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-stone-500">Clinical Overview</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                          { label: 'Sessions', value: appointments.length, icon: Calendar },
                          { label: 'Upcoming', value: appointments.filter(a => a.status === 'upcoming').length, icon: Clock },
                          { label: 'Treatment', value: 'Active', icon: Heart },
                          { label: 'Trust', value: '98%', icon: ShieldCheck },
                        ].map((stat, i) => (
                          <div key={i} className="p-4 bg-stone-900/40 border border-stone-800 rounded-2xl flex flex-col items-center justify-center text-center gap-2">
                            <stat.icon size={16} className="text-amber-600" />
                            <div>
                              <p className="text-stone-100 text-sm font-serif italic">{stat.value}</p>
                              <p className="text-[8px] uppercase tracking-tighter text-stone-500 font-black">{stat.label}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="pt-10 border-t border-stone-900 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-stone-900/50 border border-stone-800 flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center",
                            profile?.isVerified ? "bg-amber-600/10 text-amber-500" : "bg-stone-800 text-stone-600"
                          )}>
                            <ShieldCheck size={20} />
                          </div>
                          <div>
                            <p className="text-stone-200 text-xs font-bold">Identify Verified</p>
                            <p className="text-stone-500 text-[10px] uppercase tracking-widest leading-none mt-1">Trust Score: 98%</p>
                          </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-stone-900/50 border border-stone-800 flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-amber-600/10 text-amber-500 flex items-center justify-center">
                            <Clock size={20} />
                          </div>
                          <div>
                            <p className="text-stone-200 text-xs font-bold">Member Since</p>
                            <p className="text-stone-500 text-[10px] uppercase tracking-widest leading-none mt-1">
                              {new Date(profile?.memberSince || '').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                )}

                {activeTab === 'appointments' && (
                  <div className="space-y-6">
                    <div className="flex gap-4 p-1 bg-stone-900/50 border border-stone-800 rounded-xl w-fit">
                      {[
                        { id: 'upcoming', label: 'Upcoming' },
                        { id: 'history', label: 'History' },
                      ].map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => setAppSubTab(sub.id as any)}
                          className={cn(
                            "px-4 py-1.5 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all",
                            appSubTab === sub.id 
                              ? "bg-stone-800 text-stone-100 shadow-sm" 
                              : "text-stone-500 hover:text-stone-300"
                          )}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>

                    {appointments.filter(app => {
                      const isPast = new Date(app.date) < new Date(new Date().setHours(0,0,0,0));
                      if (appSubTab === 'upcoming') return app.status === 'upcoming' && !isPast;
                      return app.status !== 'upcoming' || isPast;
                    }).length === 0 ? (
                      <div className="py-20 text-center space-y-6">
                        <div className="w-24 h-24 bg-stone-900/50 rounded-full mx-auto flex items-center justify-center text-stone-800 border border-stone-800 relative group">
                          <Calendar size={40} className="group-hover:scale-110 transition-transform" />
                          <div className="absolute inset-0 bg-amber-500/5 rounded-full blur-2xl" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-stone-300 font-serif italic text-xl">
                            {appSubTab === 'upcoming' ? 'Your clinical schedule is clear.' : 'No previous clinical records found.'}
                          </p>
                          <p className="text-stone-600 text-xs uppercase tracking-widest font-bold">
                            {appSubTab === 'upcoming' ? 'Ready to take your next healthy step?' : 'Your treatment history will appear here once sessions are completed.'}
                          </p>
                        </div>
                        {appSubTab === 'upcoming' && (
                          <button 
                            onClick={onClose}
                            className="px-8 py-4 bg-amber-600 text-stone-950 text-xs font-black uppercase tracking-widest rounded-full shadow-xl shadow-amber-900/20 hover:bg-amber-500 transition-all active:scale-95"
                          >
                            Book Session Now
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4">
                        {appointments
                          .filter(app => {
                            const isPast = new Date(app.date) < new Date(new Date().setHours(0,0,0,0));
                            if (appSubTab === 'upcoming') return app.status === 'upcoming' && !isPast;
                            return app.status !== 'upcoming' || isPast;
                          })
                          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                          .map((app) => (
                          <div key={app.id} className="group bg-[#0d0d0c] border border-stone-800/50 hover:border-amber-600/30 rounded-2xl p-6 transition-all shadow-xl">
                            <div className="flex flex-col md:flex-row justify-between gap-6">
                              <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                  <div className={cn("px-2.5 py-1 rounded-full text-[8px] uppercase tracking-[0.2em] font-black border", getStatusColor(app.status))}>
                                    {new Date(app.date) < new Date(new Date().setHours(0,0,0,0)) && app.status === 'upcoming' ? 'completed' : app.status}
                                  </div>
                                  <h4 className="text-stone-100 font-serif text-xl italic">{app.treatment}</h4>
                                </div>
                                <div className="flex flex-wrap gap-8">
                                  {editingAppId === app.id ? (
                                    <div className="flex flex-col md:flex-row gap-4 w-full">
                                      <div className="flex flex-col gap-1">
                                        <label className="text-[10px] uppercase tracking-widest text-stone-600 font-bold">New Date</label>
                                        <input 
                                          type="date" 
                                          value={appEditData.date}
                                          min={new Date().toISOString().split('T')[0]}
                                          onChange={(e) => setAppEditData(prev => ({ ...prev, date: e.target.value }))}
                                          className="bg-stone-900 border border-stone-800 p-2 rounded-xl text-stone-200 text-xs focus:border-amber-600 outline-none transition-colors"
                                        />
                                      </div>
                                      <div className="flex flex-col gap-1">
                                        <label className="text-[10px] uppercase tracking-widest text-stone-600 font-bold">New Time</label>
                                        <input 
                                          type="time" 
                                          value={appEditData.time}
                                          onChange={(e) => setAppEditData(prev => ({ ...prev, time: e.target.value }))}
                                          className="bg-stone-900 border border-stone-800 p-2 rounded-xl text-stone-200 text-xs focus:border-amber-600 outline-none transition-colors"
                                        />
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center text-amber-600">
                                          <Calendar size={14} />
                                        </div>
                                        <span className="text-xs font-mono tracking-tighter text-stone-300 uppercase">{app.date}</span>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center text-amber-600">
                                          <Clock size={14} />
                                        </div>
                                        <span className="text-xs font-mono tracking-tighter text-stone-300">{app.time}</span>
                                      </div>
                                    </>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                {app.status === 'upcoming' && !(new Date(app.date) < new Date(new Date().setHours(0,0,0,0))) && (
                                  <>
                                    {editingAppId === app.id ? (
                                      <>
                                        <button 
                                          onClick={() => handleConfirmReschedule(app.id)}
                                          className="flex-1 md:flex-none py-3 px-6 rounded-xl bg-amber-600 text-stone-950 text-[10px] uppercase tracking-widest font-black shadow-lg shadow-amber-900/20 active:scale-95 transition-all"
                                        >
                                          Confirm
                                        </button>
                                        <button 
                                          onClick={() => setEditingAppId(null)}
                                          className="flex-1 md:flex-none py-3 px-6 rounded-xl bg-stone-900 border border-stone-800 text-stone-400 text-[10px] uppercase tracking-widest font-bold hover:text-stone-100 transition-colors"
                                        >
                                          Cancel
                                        </button>
                                      </>
                                    ) : (
                                      <>
                                        <button 
                                          onClick={() => handleRescheduleApp(app)}
                                          className="flex-1 md:flex-none py-3 px-6 rounded-xl bg-stone-900 border border-stone-800 text-stone-400 text-[10px] uppercase tracking-widest font-bold hover:text-stone-100 transition-colors"
                                        >
                                          Reschedule
                                        </button>
                                        <button 
                                          onClick={() => handleCancelApp(app.id)}
                                          className="flex-1 md:flex-none py-3 px-6 rounded-xl bg-amber-600 text-stone-950 text-[10px] uppercase tracking-widest font-black shadow-lg shadow-amber-900/20 active:scale-95 transition-all"
                                        >
                                          Cancel
                                        </button>
                                      </>
                                    )}
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'settings' && (
                   <div className="max-w-xl space-y-10">
                   <section className="space-y-6">
                     <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-stone-500">Preferences</h4>
                     <div className="space-y-3">
                        {[
                          { label: 'Notification Alerts', icon: Bell, checked: true },
                          { label: 'Biometric Access', icon: ShieldCheck, checked: false },
                          { label: 'Preferred Clinicians', icon: Heart, checked: true },
                        ].map((setting, idx) => (
                          <div key={idx} className="flex items-center justify-between p-4 bg-stone-900/30 border border-stone-800 rounded-2xl">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-stone-900 flex items-center justify-center text-stone-500">
                                <setting.icon size={16} />
                              </div>
                              <span className="text-stone-300 text-sm">{setting.label}</span>
                            </div>
                            <div className={cn(
                              "w-10 h-5 rounded-full relative transition-colors cursor-pointer",
                              setting.checked ? "bg-amber-600" : "bg-stone-800"
                            )}>
                              <div className={cn(
                                "absolute top-1 w-3 h-3 rounded-full bg-stone-100 transition-all",
                                setting.checked ? "right-1" : "left-1"
                              )} />
                            </div>
                          </div>
                        ))}
                     </div>
                   </section>

                   <section className="pt-10 border-t border-stone-900">
                    <div className="p-6 rounded-3xl bg-red-500/5 border border-red-500/10 space-y-4">
                      <h5 className="text-red-500 text-xs font-bold uppercase tracking-widest">Hazard Zone</h5>
                      <p className="text-stone-500 text-[10px] leading-relaxed">
                        Permanently delete your profile and all clinical history. This action is irreversible and will remove all scheduled sessions.
                      </p>
                      <button className="text-red-500 text-[10px] uppercase tracking-widest font-black border-b border-red-500/30 hover:border-red-500 transition-colors">
                        Deactivate Account
                      </button>
                    </div>
                   </section>
                 </div>
                )}
              </div>
            </main>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
