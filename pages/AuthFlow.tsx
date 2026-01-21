import React, { useState } from 'react';
import { User, UserRole, VerificationStatus, ExternalLink } from '../types';
import { ShieldCheck, Mail, Lock, User as UserIcon, GraduationCap, Github, Briefcase, ChevronRight, X, AlertCircle, Shield, Link as LinkIcon, Plus, Trash2, Globe, LogIn } from 'lucide-react';

interface AuthFlowProps {
  onComplete: (user: User) => void;
  onCancel: () => void;
  initialIntent?: UserRole;
}

const AuthFlow: React.FC<AuthFlowProps> = ({ onComplete, onCancel, initialIntent }) => {
  const [mode, setMode] = useState<'signup' | 'signin'>('signin');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    bio: '',
    currentRole: '',
    workDescription: '',
    roles: initialIntent ? [initialIntent] : [] as UserRole[],
    institutionalProof: '',
    portfolio: '',
    socialLinks: [] as ExternalLink[]
  });

  const toggleRole = (role: UserRole) => {
    setFormData(prev => ({
      ...prev,
      roles: prev.roles.includes(role) 
        ? prev.roles.filter(r => r !== role) 
        : [...prev.roles, role]
    }));
  };

  const addSocialLink = () => {
    setFormData(prev => ({
      ...prev,
      socialLinks: [...prev.socialLinks, { id: `l-${Date.now()}`, label: 'Website', url: '', type: 'link' }]
    }));
  };

  const updateSocialLink = (id: string, field: 'label' | 'url', val: string) => {
    setFormData(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.map(l => l.id === id ? { ...l, [field]: val } : l)
    }));
  };

  const handleSignIn = () => {
    if (!formData.email || !formData.password) return;
    // Mock user retrieval logic
    const mockUser: User = {
      id: `u-${formData.email.split('@')[0]}`,
      name: formData.email.split('@')[0].toUpperCase(),
      email: formData.email,
      role: [UserRole.CONTRIBUTOR, UserRole.CREATOR],
      verificationStatus: VerificationStatus.ROLE_VERIFIED,
      reputation: 88,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`,
      bio: "Active node in the global registry spine.",
      currentRole: "Registry Specialist",
      socialLinks: [],
      notifications: []
    };
    onComplete(mockUser);
  };

  const finishAuth = () => {
    const newUser: User = {
      id: `u-${Date.now()}`,
      name: formData.name || 'Anonymous User',
      email: formData.email,
      role: formData.roles,
      verificationStatus: VerificationStatus.ROLE_VERIFIED,
      reputation: 50,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`,
      bio: formData.bio,
      currentRole: formData.currentRole,
      workDescription: formData.workDescription,
      portfolio: formData.portfolio,
      socialLinks: formData.socialLinks.filter(l => l.url),
      institutionalProof: formData.institutionalProof,
      notifications: []
    };
    onComplete(newUser);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-950/40 backdrop-blur-xl flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-[3.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden animate-in fade-in zoom-in-95 duration-500 border border-border">
        
        <div className="px-12 pt-12 pb-6 flex justify-between items-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cobalt/5 border border-cobalt/10 rounded-full">
              <Shield className="w-3.5 h-3.5 text-cobalt" />
              <span className="text-[10px] font-black text-cobalt uppercase tracking-[0.2em]">Registry Identity Node</span>
            </div>
            <h2 className="text-4xl font-black text-ink tracking-tighter uppercase leading-none">
              {mode === 'signin' ? 'Sign In' : (step === 1 ? 'Core Profile' : step === 2 ? 'Context' : step === 3 ? 'Modes' : 'Verify')}
            </h2>
          </div>
          <button onClick={onCancel} className="p-2 text-slate-300 hover:text-ink transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-12 pb-12 max-h-[70vh] overflow-y-auto">
          {mode === 'signin' ? (
            <div className="space-y-8 animate-in fade-in duration-500">
               <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Registry Email</label>
                  <input 
                    type="email" 
                    placeholder="email@example.com" 
                    className="w-full px-6 py-5 bg-surface border border-border rounded-2xl outline-none font-bold text-ink focus:ring-4 focus:ring-indigo-50"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Passkey</label>
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full px-6 py-5 bg-surface border border-border rounded-2xl outline-none font-bold text-ink focus:ring-4 focus:ring-indigo-50"
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <button 
                onClick={handleSignIn}
                disabled={!formData.email || !formData.password}
                className="w-full py-6 bg-ink text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-[13px] shadow-2xl hover:bg-cobalt transition-all disabled:opacity-30 flex items-center justify-center gap-3"
              >
                Authenticate Node <LogIn className="w-4 h-4" />
              </button>
              
              <p className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                New to the spine? <button onClick={() => setMode('signup')} className="text-cobalt hover:underline">Register Identity</button>
              </p>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in duration-500">
               {step === 1 && (
                <div className="space-y-8">
                  <div className="space-y-6">
                    <input type="text" placeholder="Identity Name" className="w-full px-6 py-5 bg-surface border border-border rounded-2xl outline-none font-bold" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    <input type="email" placeholder="Email" className="w-full px-6 py-5 bg-surface border border-border rounded-2xl outline-none font-bold" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    <input type="password" placeholder="Passkey" className="w-full px-6 py-5 bg-surface border border-border rounded-2xl outline-none font-bold" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                  </div>
                  <button onClick={() => setStep(2)} disabled={!formData.name || !formData.email || !formData.password} className="w-full py-6 bg-ink text-white rounded-[2rem] font-black uppercase text-[12px] tracking-widest disabled:opacity-30">Next</button>
                  <p className="text-center text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    Already registered? <button onClick={() => setMode('signin')} className="text-cobalt hover:underline">Sign In</button>
                  </p>
                </div>
               )}
               {step === 2 && (
                 <div className="space-y-8">
                    <div className="space-y-6">
                      <input type="text" placeholder="Current Role" className="w-full px-6 py-5 bg-surface border border-border rounded-2xl outline-none font-bold" value={formData.currentRole} onChange={e => setFormData({...formData, currentRole: e.target.value})} />
                      <textarea placeholder="Professional Bio" className="w-full px-6 py-5 bg-surface border border-border rounded-2xl outline-none font-medium h-32" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} />
                    </div>
                    <div className="flex gap-4">
                       <button onClick={() => setStep(1)} className="flex-1 py-5 border border-border rounded-2xl font-black uppercase text-[10px]">Back</button>
                       <button onClick={() => setStep(3)} className="flex-[2] py-5 bg-ink text-white rounded-2xl font-black uppercase text-[10px]">Next</button>
                    </div>
                 </div>
               )}
               {step === 3 && (
                 <div className="space-y-8">
                    <div className="grid grid-cols-1 gap-4">
                      {[UserRole.CREATOR, UserRole.SKILL_CONTRIBUTOR, UserRole.CONTRIBUTOR].map(r => (
                        <button key={r} onClick={() => toggleRole(r)} className={`p-6 border-2 rounded-[2rem] text-left transition-all ${formData.roles.includes(r) ? 'border-cobalt bg-cobalt/5' : 'border-slate-50'}`}>
                          <h4 className="font-black text-sm uppercase">{r}</h4>
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-4">
                       <button onClick={() => setStep(2)} className="flex-1 py-5 border border-border rounded-2xl font-black uppercase text-[10px]">Back</button>
                       <button onClick={() => setStep(4)} disabled={formData.roles.length === 0} className="flex-[2] py-5 bg-ink text-white rounded-2xl font-black uppercase text-[10px]">Next</button>
                    </div>
                 </div>
               )}
               {step === 4 && (
                 <div className="space-y-8">
                    <input type="text" placeholder="Verification Proof (Link/ID)" className="w-full px-6 py-5 bg-surface border border-border rounded-2xl font-bold" value={formData.institutionalProof} onChange={e => setFormData({...formData, institutionalProof: e.target.value})} />
                    <button onClick={finishAuth} className="w-full py-6 bg-cobalt text-white rounded-2xl font-black uppercase text-[11px] tracking-widest shadow-2xl">Finalize Node</button>
                 </div>
               )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthFlow;