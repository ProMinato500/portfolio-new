'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, Briefcase, Award, Mail, LogOut, Plus, Trash2, 
  Edit3, Check, X, Sparkles, Code2, Users2, ShieldAlert, User, Trophy
} from 'lucide-react';
import { Project, Experience, Certification, ContactMessage, Skill, HeroRole, PersonalDetails, Award as AwardType } from '@/lib/db/schema';
import { 
  adminLogout, 
  saveProjectAction, deleteProjectAction,
  saveExperienceAction, deleteExperienceAction,
  saveCertificationAction, deleteCertificationAction,
  saveSkillAction, deleteSkillAction,
  saveHeroRoleAction, deleteHeroRoleAction,
  savePersonalDetailsAction,
  saveAwardAction, deleteAwardAction
} from '@/lib/actions/admin';

interface DashboardProps {
  initialProjects: Project[];
  initialExperiences: Experience[];
  initialCertifications: Certification[];
  initialMessages: ContactMessage[];
  initialSkills: Skill[];
  initialHeroRoles: HeroRole[];
  initialPersonalDetails: PersonalDetails;
  initialAwards: AwardType[];
}

type TabType = 'personalDetails' | 'projects' | 'experiences' | 'certifications' | 'awards' | 'skills' | 'heroRoles' | 'messages';

const CATEGORY_NAMES: Record<string, string> = {
  languages: 'Languages',
  frameworks: 'Frameworks & Libraries',
  cloudDevOps: 'Cloud & DevOps',
  core: 'Core Competencies'
};

export default function Dashboard({
  initialProjects,
  initialExperiences,
  initialCertifications,
  initialMessages,
  initialSkills,
  initialHeroRoles,
  initialPersonalDetails,
  initialAwards
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('personalDetails');
  
  // Data States
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [experiences, setExperiences] = useState<Experience[]>(initialExperiences);
  const [certifications, setCertifications] = useState<Certification[]>(initialCertifications);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [heroRoles, setHeroRoles] = useState<HeroRole[]>(initialHeroRoles);
  const [messages] = useState<ContactMessage[]>(initialMessages);
  const [personalDetails, setPersonalDetails] = useState<PersonalDetails>(initialPersonalDetails);
  const [awards, setAwards] = useState<AwardType[]>(initialAwards);

  // Form States
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingExperience, setEditingExperience] = useState<Partial<Experience> | null>(null);
  const [editingCert, setEditingCert] = useState<Partial<Certification> | null>(null);
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
  const [editingHeroRole, setEditingHeroRole] = useState<Partial<HeroRole> | null>(null);
  const [editingAward, setEditingAward] = useState<Partial<AwardType> | null>(null);
  
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  // Set timeout to clear alerts
  const showAlert = (type: 'success' | 'error', text: string) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  const handleLogout = async () => {
    await adminLogout();
    window.location.reload();
  };

  // ==========================================
  // PERSONAL DETAILS MUTATION
  // ==========================================
  const handleSavePersonalDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!personalDetails.name || !personalDetails.email || !personalDetails.phone) return;

    setIsMutating(true);
    try {
      const res = await savePersonalDetailsAction(personalDetails);
      if (res.success) {
        showAlert('success', 'Personal details saved successfully!');
      } else {
        showAlert('error', res.error || 'Failed to save personal details.');
      }
    } catch {
      showAlert('error', 'Operation failed.');
    } finally {
      setIsMutating(false);
    }
  };

  // ==========================================
  // PROJECT MUTATIONS
  // ==========================================
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title || !editingProject.company || !editingProject.description) return;
    
    setIsMutating(true);
    try {
      const projToSave = {
        id: editingProject.id,
        title: editingProject.title,
        company: editingProject.company,
        description: editingProject.description,
        bulletPoints: editingProject.bulletPoints || [],
        tags: editingProject.tags || [],
        category: editingProject.category || 'AI Platforms',
        order: Number(editingProject.order) || 1
      };
      
      const res = await saveProjectAction(projToSave);
      if (res.success) {
        showAlert('success', 'Project saved successfully!');
        if (projToSave.id) {
          setProjects(prev => prev.map(p => p.id === projToSave.id ? (projToSave as Project) : p).sort((a,b) => a.order - b.order));
        } else {
          window.location.reload();
        }
        setEditingProject(null);
      } else {
        showAlert('error', res.error || 'Failed to save project.');
      }
    } catch (err) {
      showAlert('error', 'Operation failed.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await deleteProjectAction(id);
      if (res.success) {
        setProjects(prev => prev.filter(p => p.id !== id));
        showAlert('success', 'Project deleted successfully.');
      } else {
        showAlert('error', res.error || 'Failed to delete.');
      }
    } catch {
      showAlert('error', 'Delete operation failed.');
    }
  };

  // ==========================================
  // EXPERIENCE MUTATIONS
  // ==========================================
  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExperience?.company || !editingExperience.role || !editingExperience.duration) return;
    
    setIsMutating(true);
    try {
      const expToSave = {
        id: editingExperience.id,
        company: editingExperience.company,
        role: editingExperience.role,
        location: editingExperience.location || 'India',
        duration: editingExperience.duration,
        bulletPoints: editingExperience.bulletPoints || [],
        order: Number(editingExperience.order) || 1
      };
      
      const res = await saveExperienceAction(expToSave);
      if (res.success) {
        showAlert('success', 'Experience saved successfully!');
        if (expToSave.id) {
          setExperiences(prev => prev.map(ex => ex.id === expToSave.id ? (expToSave as Experience) : ex).sort((a,b) => a.order - b.order));
        } else {
          window.location.reload();
        }
        setEditingExperience(null);
      } else {
        showAlert('error', res.error || 'Failed to save.');
      }
    } catch {
      showAlert('error', 'Operation failed.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteExperience = async (id: number) => {
    if (!confirm('Are you sure you want to delete this experience entry?')) return;
    try {
      const res = await deleteExperienceAction(id);
      if (res.success) {
        setExperiences(prev => prev.filter(e => e.id !== id));
        showAlert('success', 'Experience entry deleted.');
      } else {
        showAlert('error', res.error || 'Failed to delete.');
      }
    } catch {
      showAlert('error', 'Delete operation failed.');
    }
  };

  // ==========================================
  // CERTIFICATION MUTATIONS
  // ==========================================
  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert?.name || !editingCert.issuer || !editingCert.year) return;
    
    setIsMutating(true);
    try {
      const certToSave = {
        id: editingCert.id,
        name: editingCert.name,
        issuer: editingCert.issuer,
        year: editingCert.year,
        credentialUrl: editingCert.credentialUrl,
        order: Number(editingCert.order) || 1
      };
      
      const res = await saveCertificationAction(certToSave);
      if (res.success) {
        showAlert('success', 'Certification saved!');
        if (certToSave.id) {
          setCertifications(prev => prev.map(c => c.id === certToSave.id ? (certToSave as Certification) : c).sort((a,b) => a.order - b.order));
        } else {
          window.location.reload();
        }
        setEditingCert(null);
      } else {
        showAlert('error', res.error || 'Failed to save.');
      }
    } catch {
      showAlert('error', 'Operation failed.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteCert = async (id: number) => {
    if (!confirm('Delete this certification?')) return;
    try {
      const res = await deleteCertificationAction(id);
      if (res.success) {
        setCertifications(prev => prev.filter(c => c.id !== id));
        showAlert('success', 'Certification deleted.');
      } else {
        showAlert('error', res.error || 'Failed to delete.');
      }
    } catch {
      showAlert('error', 'Delete operation failed.');
    }
  };

  // ==========================================
  // AWARD MUTATIONS
  // ==========================================
  const handleSaveAward = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAward?.title || !editingAward.issuer || !editingAward.description) return;
    
    setIsMutating(true);
    try {
      const awardToSave = {
        id: editingAward.id,
        title: editingAward.title,
        issuer: editingAward.issuer,
        description: editingAward.description,
        order: Number(editingAward.order) || 1
      };
      
      const res = await saveAwardAction(awardToSave);
      if (res.success) {
        showAlert('success', 'Award saved successfully!');
        if (awardToSave.id) {
          setAwards(prev => prev.map(a => a.id === awardToSave.id ? (awardToSave as AwardType) : a).sort((a,b) => a.order - b.order));
        } else {
          window.location.reload();
        }
        setEditingAward(null);
      } else {
        showAlert('error', res.error || 'Failed to save.');
      }
    } catch {
      showAlert('error', 'Operation failed.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteAward = async (id: number) => {
    if (!confirm('Delete this award entry?')) return;
    try {
      const res = await deleteAwardAction(id);
      if (res.success) {
        setAwards(prev => prev.filter(a => a.id !== id));
        showAlert('success', 'Award entry deleted.');
      } else {
        showAlert('error', res.error || 'Failed to delete.');
      }
    } catch {
      showAlert('error', 'Delete operation failed.');
    }
  };

  // ==========================================
  // SKILLS MUTATIONS
  // ==========================================
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill?.name || !editingSkill.category) return;

    setIsMutating(true);
    try {
      const skillToSave = {
        id: editingSkill.id,
        category: editingSkill.category,
        name: editingSkill.name,
        order: Number(editingSkill.order) || 1
      };

      const res = await saveSkillAction(skillToSave);
      if (res.success) {
        showAlert('success', 'Skill saved!');
        if (skillToSave.id) {
          setSkills(prev => prev.map(s => s.id === skillToSave.id ? (skillToSave as Skill) : s).sort((a,b) => a.order - b.order));
        } else {
          window.location.reload();
        }
        setEditingSkill(null);
      } else {
        showAlert('error', res.error || 'Failed to save.');
      }
    } catch {
      showAlert('error', 'Operation failed.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteSkill = async (id: number) => {
    if (!confirm('Delete this skill?')) return;
    try {
      const res = await deleteSkillAction(id);
      if (res.success) {
        setSkills(prev => prev.filter(s => s.id !== id));
        showAlert('success', 'Skill deleted.');
      } else {
        showAlert('error', res.error || 'Failed to delete.');
      }
    } catch {
      showAlert('error', 'Delete operation failed.');
    }
  };

  // ==========================================
  // HERO ROLES MUTATIONS
  // ==========================================
  const handleSaveHeroRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingHeroRole?.name) return;

    setIsMutating(true);
    try {
      const roleToSave = {
        id: editingHeroRole.id,
        name: editingHeroRole.name,
        order: Number(editingHeroRole.order) || 1
      };

      const res = await saveHeroRoleAction(roleToSave);
      if (res.success) {
        showAlert('success', 'Hero role saved!');
        if (roleToSave.id) {
          setHeroRoles(prev => prev.map(r => r.id === roleToSave.id ? (roleToSave as HeroRole) : r).sort((a,b) => a.order - b.order));
        } else {
          window.location.reload();
        }
        setEditingHeroRole(null);
      } else {
        showAlert('error', res.error || 'Failed to save.');
      }
    } catch {
      showAlert('error', 'Operation failed.');
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteHeroRole = async (id: number) => {
    if (!confirm('Delete this hero typing role?')) return;
    try {
      const res = await deleteHeroRoleAction(id);
      if (res.success) {
        setHeroRoles(prev => prev.filter(r => r.id !== id));
        showAlert('success', 'Hero role deleted.');
      } else {
        showAlert('error', res.error || 'Failed to delete.');
      }
    } catch {
      showAlert('error', 'Delete operation failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] text-gray-200 flex flex-col">
      {/* Header bar */}
      <header className="glass-nav py-4 px-6 sticky top-0 z-40 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-neon-blue to-neon-cyan flex items-center justify-center font-bold text-black text-sm">
            PN
          </span>
          <span className="font-semibold text-white tracking-wide">
            Pradipta Nandi <span className="text-xs font-mono text-neon-blue bg-neon-blue/10 px-2.5 py-0.5 rounded-full border border-neon-blue/20 ml-2">ADMIN</span>
          </span>
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-400 hover:text-white border border-red-500/20 hover:border-red-500/50 bg-red-500/5 hover:bg-red-500/10 rounded-lg transition-all font-semibold font-mono"
        >
          <LogOut className="w-3.5 h-3.5" /> Logout
        </button>
      </header>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 max-w-7xl w-full mx-auto p-6 gap-6">
        
        {/* Sidebar tabs navigation */}
        <div className="md:col-span-3 flex flex-col gap-2.5">
          <span className="text-[10px] font-mono tracking-widest text-gray-600 uppercase px-3">Tabs Navigation</span>
          
          <button
            onClick={() => { setActiveTab('personalDetails'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'personalDetails' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <User className="w-4 h-4" /> Personal Details
          </button>

          <button
            onClick={() => { setActiveTab('projects'); setEditingProject(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'projects' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <FolderGit2 className="w-4 h-4" /> Projects
          </button>
          
          <button
            onClick={() => { setActiveTab('experiences'); setEditingExperience(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'experiences' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <Briefcase className="w-4 h-4" /> Experience
          </button>

          <button
            onClick={() => { setActiveTab('certifications'); setEditingCert(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'certifications' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <Award className="w-4 h-4" /> Certifications
          </button>

          <button
            onClick={() => { setActiveTab('awards'); setEditingAward(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'awards' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <Trophy className="w-4 h-4" /> Honors & Awards
          </button>

          <button
            onClick={() => { setActiveTab('skills'); setEditingSkill(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'skills' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <Code2 className="w-4 h-4" /> Skills
          </button>

          <button
            onClick={() => { setActiveTab('heroRoles'); setEditingHeroRole(null); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'heroRoles' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <Users2 className="w-4 h-4" /> Hero Roles
          </button>

          <button
            onClick={() => setActiveTab('messages')}
            className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'messages' ? 'bg-neon-blue/15 text-neon-blue border-l-2 border-neon-blue' : 'text-gray-400 hover:text-white hover:bg-white/2'
            }`}
          >
            <span className="flex items-center gap-3"><Mail className="w-4 h-4" /> Recruiter Inbox</span>
            {messages.length > 0 && (
              <span className="text-[10px] bg-neon-cyan/25 text-neon-cyan px-2 py-0.5 rounded-full font-mono font-bold">
                {messages.length}
              </span>
            )}
          </button>
        </div>

        {/* Workspace Display Area */}
        <div className="md:col-span-9 flex flex-col gap-6">
          {/* Status Alert Messages */}
          <AnimatePresence>
            {statusMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-3.5 rounded-xl border flex items-center gap-2.5 text-sm ${
                  statusMsg.type === 'success' ? 'border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan' : 'border-red-500/20 bg-red-500/5 text-red-400'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{statusMsg.text}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ==========================================
              TAB CONTENT: PERSONAL DETAILS
              ========================================== */}
          {activeTab === 'personalDetails' && (
            <form onSubmit={handleSavePersonalDetails} className="glass-card p-6 rounded-2xl flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-neon-blue" /> Personal Details & Text Content
                </h2>
                <button
                  type="submit"
                  disabled={isMutating}
                  className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xs font-semibold rounded-lg shadow-md transition-all cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" /> {isMutating ? 'Saving...' : 'Save Settings'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    value={personalDetails.name}
                    onChange={e => setPersonalDetails({...personalDetails, name: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">Hero Title Logo</label>
                  <input
                    type="text"
                    required
                    value={personalDetails.heroTitle}
                    onChange={e => setPersonalDetails({...personalDetails, heroTitle: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">Hero Status Badge</label>
                  <input
                    type="text"
                    required
                    value={personalDetails.heroBadge}
                    onChange={e => setPersonalDetails({...personalDetails, heroBadge: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">Hero Main Heading (Use '|' for gradient break)</label>
                  <input
                    type="text"
                    required
                    value={personalDetails.heroHeading}
                    onChange={e => setPersonalDetails({...personalDetails, heroHeading: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={personalDetails.email}
                    onChange={e => setPersonalDetails({...personalDetails, email: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={personalDetails.phone}
                    onChange={e => setPersonalDetails({...personalDetails, phone: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">Location Display</label>
                  <input
                    type="text"
                    required
                    value={personalDetails.location}
                    onChange={e => setPersonalDetails({...personalDetails, location: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-gray-500 uppercase">LinkedIn Profile Link</label>
                  <input
                    type="url"
                    required
                    value={personalDetails.linkedinUrl}
                    onChange={e => setPersonalDetails({...personalDetails, linkedinUrl: e.target.value})}
                    className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-gray-500 uppercase">Hero Description Paragraph</label>
                <textarea
                  required
                  rows={3}
                  value={personalDetails.heroDescription}
                  onChange={e => setPersonalDetails({...personalDetails, heroDescription: e.target.value})}
                  className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue resize-none font-light"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono text-gray-500 uppercase">About Section Headline</label>
                <input
                  type="text"
                  required
                  value={personalDetails.aboutTitle}
                  onChange={e => setPersonalDetails({...personalDetails, aboutTitle: e.target.value})}
                  className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                />
              </div>

              <div className="flex flex-col gap-2 border-t border-white/5 pt-4">
                <label className="text-[10px] font-mono text-gray-500 uppercase">About Summary Paragraphs</label>
                {personalDetails.aboutParagraphs.map((para, idx) => (
                  <div key={idx} className="flex gap-2 items-start">
                    <textarea
                      required
                      rows={3}
                      value={para}
                      onChange={e => {
                        const newParagraphs = [...personalDetails.aboutParagraphs];
                        newParagraphs[idx] = e.target.value;
                        setPersonalDetails({...personalDetails, aboutParagraphs: newParagraphs});
                      }}
                      className="flex-1 px-3 py-2 rounded-lg bg-white/3 border border-white/10 text-xs text-white focus:outline-none focus:border-neon-blue resize-none font-light"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const newParagraphs = personalDetails.aboutParagraphs.filter((_, i) => i !== idx);
                        setPersonalDetails({...personalDetails, aboutParagraphs: newParagraphs});
                      }}
                      className="px-3 py-2 border border-red-500/20 text-red-400 hover:bg-red-500/5 rounded-lg text-xs cursor-pointer font-mono"
                    >
                      Delete
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setPersonalDetails({...personalDetails, aboutParagraphs: [...personalDetails.aboutParagraphs, '']})}
                  className="mt-1 self-start px-3 py-1.5 border border-white/10 hover:border-white/20 hover:bg-white/2 text-[11px] rounded-lg cursor-pointer font-mono"
                >
                  + Add Paragraph
                </button>
              </div>
            </form>
          )}

          {/* ==========================================
              TAB CONTENT: PROJECTS
              ========================================== */}
          {activeTab === 'projects' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FolderGit2 className="w-5 h-5 text-neon-blue" /> Manage Projects
                </h2>
                {!editingProject && (
                  <button
                    onClick={() => setEditingProject({})}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue border border-neon-blue/30 text-xs font-semibold rounded-lg font-mono transition-all"
                  >
                    <Plus className="w-4 h-4" /> Add Project
                  </button>
                )}
              </div>

              {editingProject ? (
                <form onSubmit={handleSaveProject} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <h3 className="font-bold text-white text-md">
                      {editingProject.id ? 'Edit Project' : 'New Project'}
                    </h3>
                    <button type="button" onClick={() => setEditingProject(null)} className="p-1 text-gray-500 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Project Title</label>
                      <input 
                        type="text" 
                        required
                        value={editingProject.title || ''}
                        onChange={e => setEditingProject({...editingProject, title: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Company</label>
                      <input 
                        type="text" 
                        required
                        value={editingProject.company || ''}
                        onChange={e => setEditingProject({...editingProject, company: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Category</label>
                      <input 
                        type="text" 
                        value={editingProject.category || ''}
                        onChange={e => setEditingProject({...editingProject, category: e.target.value})}
                        placeholder="AI Platforms, AI Applications, etc."
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Display Order (Sorting)</label>
                      <input 
                        type="number" 
                        value={editingProject.order || ''}
                        onChange={e => setEditingProject({...editingProject, order: Number(e.target.value)})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-gray-500 uppercase">Short Description</label>
                    <textarea 
                      required
                      rows={3}
                      value={editingProject.description || ''}
                      onChange={e => setEditingProject({...editingProject, description: e.target.value})}
                      className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-gray-500 uppercase">Tags (Comma-separated)</label>
                    <input 
                      type="text" 
                      placeholder="React, FastAPI, LLM"
                      value={editingProject.tags?.join(', ') || ''}
                      onChange={e => setEditingProject({...editingProject, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                      className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-gray-500 uppercase">Bullet Points Achievements</label>
                    {(editingProject.bulletPoints || []).map((bp, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input 
                          type="text" 
                          value={bp}
                          onChange={e => {
                            const newBps = [...(editingProject.bulletPoints || [])];
                            newBps[idx] = e.target.value;
                            setEditingProject({...editingProject, bulletPoints: newBps});
                          }}
                          className="flex-1 px-3 py-2 rounded-lg bg-white/3 border border-white/10 text-xs text-white focus:outline-none focus:border-neon-blue"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            const newBps = (editingProject.bulletPoints || []).filter((_, i) => i !== idx);
                            setEditingProject({...editingProject, bulletPoints: newBps});
                          }}
                          className="p-2 border border-red-500/20 text-red-400 hover:bg-red-500/5 rounded-lg text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => setEditingProject({...editingProject, bulletPoints: [...(editingProject.bulletPoints || []), '']})}
                      className="mt-1 self-start px-3 py-1.5 border border-white/10 hover:border-white/20 hover:bg-white/2 text-[11px] rounded-lg"
                    >
                      + Add Bullet Point
                    </button>
                  </div>

                  <div className="flex gap-3 justify-end mt-4">
                    <button type="button" onClick={() => setEditingProject(null)} className="px-4 py-2 border border-white/5 bg-white/2 hover:bg-white/5 rounded-lg text-xs font-semibold transition-all">Cancel</button>
                    <button type="submit" disabled={isMutating} className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xs font-semibold rounded-lg shadow-md transition-all">
                      <Check className="w-3.5 h-3.5" /> {isMutating ? 'Saving...' : 'Save Project'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-3">
                  {projects.map((project) => (
                    <div key={project.id} className="glass-card p-4 rounded-xl flex items-center justify-between gap-4 border-white/5">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base leading-snug">{project.title}</h4>
                        <p className="text-xs text-gray-400 font-mono mt-1">
                          {project.company} • Order #{project.order} • {project.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setEditingProject(project)} className="p-2 border border-white/5 bg-white/3 hover:border-white/15 text-gray-300 rounded-lg hover:text-white"><Edit3 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDeleteProject(project.id!)} className="p-2 border border-red-500/10 bg-red-500/2 hover:border-red-500/30 text-red-400 rounded-lg hover:text-white"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB CONTENT: EXPERIENCES
              ========================================== */}
          {activeTab === 'experiences' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-neon-blue" /> Manage Experience
                </h2>
                {!editingExperience && (
                  <button
                    onClick={() => setEditingExperience({})}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue border border-neon-blue/30 text-xs font-semibold rounded-lg font-mono transition-all"
                  >
                    <Plus className="w-4 h-4" /> Add Experience
                  </button>
                )}
              </div>

              {editingExperience ? (
                <form onSubmit={handleSaveExperience} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <h3 className="font-bold text-white text-md">{editingExperience.id ? 'Edit Experience' : 'New Experience'}</h3>
                    <button type="button" onClick={() => setEditingExperience(null)} className="p-1 text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Company</label>
                      <input 
                        type="text" 
                        required
                        value={editingExperience.company || ''}
                        onChange={e => setEditingExperience({...editingExperience, company: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Role</label>
                      <input 
                        type="text" 
                        required
                        value={editingExperience.role || ''}
                        onChange={e => setEditingExperience({...editingExperience, role: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Location</label>
                      <input 
                        type="text" 
                        value={editingExperience.location || ''}
                        onChange={e => setEditingExperience({...editingExperience, location: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Duration</label>
                      <input 
                        type="text" 
                        required
                        value={editingExperience.duration || ''}
                        onChange={e => setEditingExperience({...editingExperience, duration: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Order</label>
                      <input 
                        type="number" 
                        value={editingExperience.order || ''}
                        onChange={e => setEditingExperience({...editingExperience, order: Number(e.target.value)})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-mono text-gray-500 uppercase">Bullet Points</label>
                    {(editingExperience.bulletPoints || []).map((bp, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input 
                          type="text" 
                          value={bp}
                          onChange={e => {
                            const newBps = [...(editingExperience.bulletPoints || [])];
                            newBps[idx] = e.target.value;
                            setEditingExperience({...editingExperience, bulletPoints: newBps});
                          }}
                          className="flex-1 px-3 py-2 rounded-lg bg-white/3 border border-white/10 text-xs text-white focus:outline-none focus:border-neon-blue"
                        />
                        <button type="button" onClick={() => {
                          const newBps = (editingExperience.bulletPoints || []).filter((_, i) => i !== idx);
                          setEditingExperience({...editingExperience, bulletPoints: newBps});
                        }} className="p-2 border border-red-500/20 text-red-400 hover:bg-red-500/5 rounded-lg text-xs">Delete</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => setEditingExperience({...editingExperience, bulletPoints: [...(editingExperience.bulletPoints || []), '']})} className="mt-1 self-start px-3 py-1.5 border border-white/10 hover:border-white/20 text-[11px] rounded-lg">+ Add Bullet Point</button>
                  </div>

                  <div className="flex gap-3 justify-end mt-4">
                    <button type="button" onClick={() => setEditingExperience(null)} className="px-4 py-2 border border-white/5 bg-white/2 hover:bg-white/5 rounded-lg text-xs font-semibold transition-all">Cancel</button>
                    <button type="submit" disabled={isMutating} className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xs font-semibold rounded-lg shadow-md transition-all">Save Experience</button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-3">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="glass-card p-4 rounded-xl flex items-center justify-between gap-4 border-white/5">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base leading-snug">{exp.company}</h4>
                        <p className="text-xs text-gray-400 font-mono mt-1">{exp.role} • {exp.duration} • Order #{exp.order}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setEditingExperience(exp)} className="p-2 border border-white/5 bg-white/3 hover:border-white/15 text-gray-300 rounded-lg hover:text-white"><Edit3 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDeleteExperience(exp.id!)} className="p-2 border border-red-500/10 bg-red-500/2 hover:border-red-500/30 text-red-400 rounded-lg hover:text-white"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB CONTENT: CERTIFICATIONS
              ========================================== */}
          {activeTab === 'certifications' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-neon-blue" /> Manage Certifications
                </h2>
                {!editingCert && (
                  <button
                    onClick={() => setEditingCert({})}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue border border-neon-blue/30 text-xs font-semibold rounded-lg font-mono transition-all"
                  >
                    <Plus className="w-4 h-4" /> Add Cert
                  </button>
                )}
              </div>

              {editingCert ? (
                <form onSubmit={handleSaveCert} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <h3 className="font-bold text-white text-md">{editingCert.id ? 'Edit Cert' : 'New Cert'}</h3>
                    <button type="button" onClick={() => setEditingCert(null)} className="p-1 text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Cert Name</label>
                      <input 
                        type="text" 
                        required
                        value={editingCert.name || ''}
                        onChange={e => setEditingCert({...editingCert, name: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Issuer</label>
                      <input 
                        type="text" 
                        required
                        value={editingCert.issuer || ''}
                        onChange={e => setEditingCert({...editingCert, issuer: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Year</label>
                      <input 
                        type="text" 
                        required
                        value={editingCert.year || ''}
                        onChange={e => setEditingCert({...editingCert, year: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Order</label>
                      <input 
                        type="number" 
                        value={editingCert.order || ''}
                        onChange={e => setEditingCert({...editingCert, order: Number(e.target.value)})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end mt-4">
                    <button type="button" onClick={() => setEditingCert(null)} className="px-4 py-2 border border-white/5 bg-white/2 hover:bg-white/5 rounded-lg text-xs font-semibold transition-all">Cancel</button>
                    <button type="submit" disabled={isMutating} className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xs font-semibold rounded-lg shadow-md transition-all">Save Cert</button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-3">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="glass-card p-4 rounded-xl flex items-center justify-between gap-4 border-white/5">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base leading-snug">{cert.name}</h4>
                        <p className="text-xs text-gray-400 font-mono mt-1">{cert.issuer} • {cert.year} • Order #{cert.order}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setEditingCert(cert)} className="p-2 border border-white/5 bg-white/3 hover:border-white/15 text-gray-300 rounded-lg hover:text-white"><Edit3 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDeleteCert(cert.id!)} className="p-2 border border-red-500/10 bg-red-500/2 hover:border-red-500/30 text-red-400 rounded-lg hover:text-white"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB CONTENT: HONORS & AWARDS
              ========================================== */}
          {activeTab === 'awards' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-neon-purple" /> Manage Honors & Awards
                </h2>
                {!editingAward && (
                  <button
                    onClick={() => setEditingAward({})}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-neon-purple/10 hover:bg-neon-purple/20 text-neon-purple border border-neon-purple/30 text-xs font-semibold rounded-lg font-mono transition-all"
                  >
                    <Plus className="w-4 h-4" /> Add Award
                  </button>
                )}
              </div>

              {editingAward ? (
                <form onSubmit={handleSaveAward} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <h3 className="font-bold text-white text-md">{editingAward.id ? 'Edit Award' : 'New Award'}</h3>
                    <button type="button" onClick={() => setEditingAward(null)} className="p-1 text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 col-span-2">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Award Title</label>
                      <input 
                        type="text" 
                        required
                        value={editingAward.title || ''}
                        onChange={e => setEditingAward({...editingAward, title: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-purple"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Issuer</label>
                      <input 
                        type="text" 
                        required
                        value={editingAward.issuer || ''}
                        onChange={e => setEditingAward({...editingAward, issuer: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-purple"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Order</label>
                      <input 
                        type="number" 
                        value={editingAward.order || ''}
                        onChange={e => setEditingAward({...editingAward, order: Number(e.target.value)})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-purple"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-gray-500 uppercase">Description</label>
                    <textarea 
                      required
                      rows={3}
                      value={editingAward.description || ''}
                      onChange={e => setEditingAward({...editingAward, description: e.target.value})}
                      className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-purple resize-none"
                    />
                  </div>

                  <div className="flex gap-3 justify-end mt-4">
                    <button type="button" onClick={() => setEditingAward(null)} className="px-4 py-2 border border-white/5 bg-white/2 hover:bg-white/5 rounded-lg text-xs font-semibold transition-all">Cancel</button>
                    <button type="submit" disabled={isMutating} className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-neon-purple to-pink-500 text-black text-xs font-semibold rounded-lg shadow-md transition-all">Save Award</button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-3">
                  {awards.map((award) => (
                    <div key={award.id} className="glass-card p-4 rounded-xl flex items-center justify-between gap-4 border-white/5">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base leading-snug">{award.title}</h4>
                        <p className="text-xs text-gray-400 font-mono mt-1">{award.issuer} • Order #{award.order}</p>
                        <p className="text-xs text-gray-400 mt-1">{award.description}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button onClick={() => setEditingAward(award)} className="p-2 border border-white/5 bg-white/3 hover:border-white/15 text-gray-300 rounded-lg hover:text-white"><Edit3 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDeleteAward(award.id!)} className="p-2 border border-red-500/10 bg-red-500/2 hover:border-red-500/30 text-red-400 rounded-lg hover:text-white"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB CONTENT: SKILLS
              ========================================== */}
          {activeTab === 'skills' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-neon-blue" /> Manage Skills Catalog
                </h2>
                {!editingSkill && (
                  <button
                    onClick={() => setEditingSkill({ category: 'languages' })}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue border border-neon-blue/30 text-xs font-semibold rounded-lg font-mono transition-all"
                  >
                    <Plus className="w-4 h-4" /> Add Skill
                  </button>
                )}
              </div>

              {editingSkill ? (
                <form onSubmit={handleSaveSkill} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <h3 className="font-bold text-white text-md">{editingSkill.id ? 'Edit Skill' : 'New Skill'}</h3>
                    <button type="button" onClick={() => setEditingSkill(null)} className="p-1 text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Skill Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Python, React, etc."
                        value={editingSkill.name || ''}
                        onChange={e => setEditingSkill({...editingSkill, name: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Category</label>
                      <select
                        value={editingSkill.category || 'languages'}
                        onChange={e => setEditingSkill({...editingSkill, category: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue font-mono"
                      >
                        {Object.entries(CATEGORY_NAMES).map(([key, name]) => (
                          <option key={key} value={key} className="bg-[#020205] text-white">
                            {name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Order</label>
                      <input 
                        type="number" 
                        value={editingSkill.order || ''}
                        onChange={e => setEditingSkill({...editingSkill, order: Number(e.target.value)})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end mt-4">
                    <button type="button" onClick={() => setEditingSkill(null)} className="px-4 py-2 border border-white/5 bg-white/2 hover:bg-white/5 rounded-lg text-xs font-semibold transition-all">Cancel</button>
                    <button type="submit" disabled={isMutating} className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xs font-semibold rounded-lg shadow-md transition-all">Save Skill</button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-6">
                  {Object.entries(CATEGORY_NAMES).map(([catKey, catName]) => {
                    const filtered = skills.filter(s => s.category === catKey);
                    return (
                      <div key={catKey} className="flex flex-col gap-3">
                        <h3 className="text-sm font-mono text-neon-blue border-b border-white/5 pb-1 uppercase tracking-wider">{catName}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {filtered.map(skill => (
                            <div key={skill.id} className="glass-card px-4 py-2.5 rounded-xl flex items-center justify-between gap-4 border-white/5">
                              <span className="text-sm font-mono text-gray-300">{skill.name}</span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button onClick={() => setEditingSkill(skill)} className="p-1.5 border border-white/5 bg-white/3 hover:border-white/15 text-gray-400 rounded-lg hover:text-white"><Edit3 className="w-3 h-3" /></button>
                                <button onClick={() => handleDeleteSkill(skill.id!)} className="p-1.5 border border-red-500/10 bg-red-500/2 hover:border-red-500/30 text-red-400 rounded-lg hover:text-white"><Trash2 className="w-3 h-3" /></button>
                              </div>
                            </div>
                          ))}
                          {filtered.length === 0 && <p className="text-xs text-gray-600 font-mono italic">No skills configured</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB CONTENT: HERO ROLES
              ========================================== */}
          {activeTab === 'heroRoles' && (
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Users2 className="w-5 h-5 text-neon-blue" /> Manage Hero Typing Roles
                </h2>
                {!editingHeroRole && (
                  <button
                    onClick={() => setEditingHeroRole({})}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue border border-neon-blue/30 text-xs font-semibold rounded-lg font-mono transition-all"
                  >
                    <Plus className="w-4 h-4" /> Add Role
                  </button>
                )}
              </div>

              {editingHeroRole ? (
                <form onSubmit={handleSaveHeroRole} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <h3 className="font-bold text-white text-md">{editingHeroRole.id ? 'Edit Role' : 'New Role'}</h3>
                    <button type="button" onClick={() => setEditingHeroRole(null)} className="p-1 text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Role Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="AI Agent Engineer, etc."
                        value={editingHeroRole.name || ''}
                        onChange={e => setEditingHeroRole({...editingHeroRole, name: e.target.value})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-gray-500 uppercase">Order</label>
                      <input 
                        type="number" 
                        value={editingHeroRole.order || ''}
                        onChange={e => setEditingHeroRole({...editingHeroRole, order: Number(e.target.value)})}
                        className="px-3.5 py-2.5 rounded-lg bg-white/3 border border-white/10 text-sm text-white focus:outline-none focus:border-neon-blue"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end mt-4">
                    <button type="button" onClick={() => setEditingHeroRole(null)} className="px-4 py-2 border border-white/5 bg-white/2 hover:bg-white/5 rounded-lg text-xs font-semibold transition-all">Cancel</button>
                    <button type="submit" disabled={isMutating} className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-neon-blue to-neon-cyan text-black text-xs font-semibold rounded-lg shadow-md transition-all">Save Role</button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col gap-3">
                  {heroRoles.map((role) => (
                    <div key={role.id} className="glass-card p-4 rounded-xl flex items-center justify-between gap-4 border-white/5">
                      <div>
                        <h4 className="font-bold text-white text-sm sm:text-base leading-snug">{role.name}</h4>
                        <p className="text-xs text-gray-400 font-mono mt-1">Order #{role.order}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setEditingHeroRole(role)} className="p-2 border border-white/5 bg-white/3 hover:border-white/15 text-gray-300 rounded-lg hover:text-white"><Edit3 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDeleteHeroRole(role.id!)} className="p-2 border border-red-500/10 bg-red-500/2 hover:border-red-500/30 text-red-400 rounded-lg hover:text-white"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              TAB CONTENT: MESSAGES (INBOX)
              ========================================== */}
          {activeTab === 'messages' && (
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Mail className="w-5 h-5 text-neon-blue" /> Recruiter Inbox Messages
              </h2>

              {messages.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center gap-3">
                  <span className="p-3.5 rounded-full bg-white/2 border border-white/5 text-gray-600">
                    <Mail className="w-6 h-6" />
                  </span>
                  <p className="text-sm text-gray-500 font-light font-mono">No incoming messages found.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className="glass-card p-5 rounded-2xl flex flex-col gap-3.5 relative overflow-hidden border-white/5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-white/5 pb-2.5">
                        <div>
                          <h4 className="font-bold text-white text-base tracking-wide">{msg.name}</h4>
                          <a href={`mailto:${msg.email}`} className="text-xs font-mono text-neon-blue hover:text-neon-cyan hover:underline">
                            {msg.email}
                          </a>
                        </div>
                        {msg.createdAt && (
                          <span className="text-[10px] font-mono text-gray-500">
                            {new Date(msg.createdAt).toLocaleDateString()} {new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed font-light whitespace-pre-wrap">{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
