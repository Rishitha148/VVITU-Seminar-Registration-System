import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { SeminarCard } from './components/SeminarCard';
import { SeminarDetailModal } from './components/SeminarDetailModal';
import { RegistrationModal } from './components/RegistrationModal';
import { RegistrationPassModal } from './components/RegistrationPassModal';
import { ParticipantDashboard } from './components/ParticipantDashboard';
import { OrganizerDashboard } from './components/OrganizerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { SdlcDocumentationView } from './components/SdlcDocumentationView';
import { AuthModal } from './components/AuthModal';
import { Seminar, Registration } from './types';
import {
  Search,
  SlidersHorizontal,
  Calendar,
  Sparkles,
  GraduationCap,
  Users,
  Award,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Building2,
  ChevronRight,
  Filter,
} from 'lucide-react';

const MainContent: React.FC = () => {
  const {
    currentUser,
    seminars,
    registrations,
    activeTab,
    setActiveTab,
  } = useApp();

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [feeFilter, setFeeFilter] = useState<'All' | 'Free' | 'Paid'>('All');
  const [onlyOpenSeats, setOnlyOpenSeats] = useState(false);

  // Modal states
  const [activeSeminarDetail, setActiveSeminarDetail] = useState<Seminar | null>(null);
  const [registeringSeminar, setRegisteringSeminar] = useState<Seminar | null>(null);
  const [viewingPass, setViewingPass] = useState<Registration | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Filter seminars
  const filteredSeminars = seminars.filter((sem) => {
    const matchesSearch =
      sem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sem.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sem.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sem.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (sem.description && sem.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' ||
      sem.category === selectedCategory ||
      (selectedCategory.includes('Civil') && sem.category.includes('Civil'));
    const matchesDept = selectedDept === 'All' || sem.department === selectedDept;
    const matchesFee =
      feeFilter === 'All'
        ? true
        : feeFilter === 'Free'
        ? sem.fee_inr === 0
        : sem.fee_inr > 0;

    const seatsLeft = sem.seat_limit - sem.registered_count;
    const matchesOpen = !onlyOpenSeats || (sem.status === 'Open' && seatsLeft > 0);

    return matchesSearch && matchesCategory && matchesDept && matchesFee && matchesOpen;
  });

  const categories = [
    'All',
    'Artificial Intelligence',
    'Cybersecurity',
    'Mechanical & EV',
    'Civil & Sustainable Engineering',
    'Software Engineering',
  ];

  const totalSeatsAllocated = seminars.reduce((acc, s) => acc + s.seat_limit, 0);
  const totalRegisteredSeats = seminars.reduce((acc, s) => acc + s.registered_count, 0);

  const handleOpenRegistration = (sem: Seminar) => {
    setRegisteringSeminar(sem);
  };

  const handleOpenPassFromId = (registrationId: string) => {
    const found = registrations.find((r) => r.registration_id === registrationId);
    if (found) {
      setViewingPass(found);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      {/* Top Navbar */}
      <Navbar onOpenAuthModal={() => setIsAuthModalOpen(true)} />

      {/* Main Tab Routing */}
      <main className="flex-1">
        {activeTab === 'browse' && (
          <div className="space-y-8 pb-16">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-b from-[#0b1b36] via-[#102a54] to-[#1e3a6a] text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b border-blue-900 shadow-lg">
              <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-2xl space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                        <GraduationCap className="w-4 h-4 text-blue-300" />
                        <span>VVITU • Department of Academic Affairs</span>
                      </div>
                      <span className="text-xs text-blue-200 font-semibold">
                        Nambur, Guntur, Andhra Pradesh, India
                      </span>
                    </div>

                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-blue-300 block mb-1">
                        Seminar Registration & Management System
                      </span>
                      <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                        VVITU <span className="text-blue-400">SEMINAR PORTAL</span>
                      </h1>
                    </div>

                    <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                      Discover technical seminars, workshops, expert lectures, and academic symposiums hosted by VVITU. Register online, reserve available seats, and access your digital admission pass.
                    </p>

                    {/* Quick Search bar in Hero */}
                    <div className="pt-2">
                      <div className="relative max-w-xl">
                        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                        <input
                          type="text"
                          placeholder="Search seminar title, speaker, department, auditorium..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-12 pr-4 py-3 bg-white text-slate-900 placeholder-slate-400 rounded-2xl shadow-xl text-sm focus:outline-hidden focus:ring-4 focus:ring-blue-400/30 font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Highlights Summary Card */}
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 text-white max-w-md w-full shadow-2xl">
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/15">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Live Capacity Summary
                      </span>
                      <span className="text-xs font-bold text-emerald-300 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        Active Sessions
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-white/10 p-3 rounded-2xl">
                        <p className="text-2xl font-black text-white">{seminars.length}</p>
                        <p className="text-[11px] text-slate-300 font-semibold uppercase mt-0.5">Seminars Published</p>
                      </div>
                      <div className="bg-white/10 p-3 rounded-2xl">
                        <p className="text-2xl font-black text-blue-300">{totalRegisteredSeats}</p>
                        <p className="text-[11px] text-slate-300 font-semibold uppercase mt-0.5">Students Registered</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/15 text-xs text-slate-300 flex items-center justify-between">
                      <span>Total Campus Capacity: {totalSeatsAllocated} seats</span>
                      <button
                        onClick={() => setActiveTab('sdlc-docs')}
                        className="text-blue-300 hover:text-white font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>SDLC Docs</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Catalog & Filter Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              {/* Filter Pills and Dropdowns */}
              <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                {/* Categories */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                    Domain:
                  </span>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-blue-700 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Sub-Filters */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div className="flex flex-wrap items-center gap-4">
                    {/* Fee Filter */}
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-500">Entry Fee:</span>
                      <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
                        {(['All', 'Free', 'Paid'] as const).map((type) => (
                          <button
                            key={type}
                            onClick={() => setFeeFilter(type)}
                            className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                              feeFilter === type ? 'bg-white text-blue-900 shadow-2xs' : 'text-slate-600'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Only Available Seats checkbox */}
                    <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={onlyOpenSeats}
                        onChange={(e) => setOnlyOpenSeats(e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>Only Show Open / Available Seats</span>
                    </label>
                  </div>

                  <div className="text-slate-500 font-semibold">
                    Showing <strong className="text-slate-900">{filteredSeminars.length}</strong> of {seminars.length} seminars
                  </div>
                </div>
              </div>

              {/* Seminar Cards Grid */}
              {filteredSeminars.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-xl mx-auto">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-base font-bold text-slate-800">No Seminars Match Your Criteria</h3>
                  <p className="text-xs text-slate-500 mt-1 mb-4">
                    Try clearing search queries or switching categories to view all scheduled sessions.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setFeeFilter('All');
                      setOnlyOpenSeats(false);
                    }}
                    className="px-4 py-2 bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredSeminars.map((seminar) => (
                    <SeminarCard
                      key={seminar.seminar_id}
                      seminar={seminar}
                      onSelect={(sem) => setActiveSeminarDetail(sem)}
                      onRegister={(sem) => handleOpenRegistration(sem)}
                      onViewPass={(regId) => handleOpenPassFromId(regId)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Participant Registrations */}
        {activeTab === 'my-registrations' && (
          <ParticipantDashboard
            onOpenPass={(reg) => setViewingPass(reg)}
            onBrowseSeminars={() => setActiveTab('browse')}
          />
        )}

        {/* Tab 3: Organizer Portal */}
        {activeTab === 'organizer' && <OrganizerDashboard />}

        {/* Tab 4: Admin Governance */}
        {activeTab === 'admin' && <AdminDashboard />}

        {/* Tab 5: SDLC & Test Runner */}
        {activeTab === 'sdlc-docs' && <SdlcDocumentationView />}
      </main>

      {/* Global Modals */}
      <SeminarDetailModal
        seminar={activeSeminarDetail}
        onClose={() => setActiveSeminarDetail(null)}
        onRegister={(sem) => setRegisteringSeminar(sem)}
        onViewPass={(regId) => handleOpenPassFromId(regId)}
      />

      <RegistrationModal
        seminar={registeringSeminar}
        onClose={() => setRegisteringSeminar(null)}
        onSuccess={(reg) => {
          setRegisteringSeminar(null);
          setViewingPass(reg);
        }}
      />

      <RegistrationPassModal
        registration={viewingPass}
        onClose={() => setViewingPass(null)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-[#0b1b36] text-slate-400 text-xs border-t border-blue-950 py-10 px-4 sm:px-6 lg:px-8 mt-auto no-print">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-white font-black text-sm">
              <GraduationCap className="w-5 h-5 text-blue-400" />
              <span>VVITU SEMINAR PORTAL</span>
            </div>
            <p className="text-[12px] font-bold text-slate-200">
              Vasireddy Venkatadri International Technological University (VVITU)
            </p>
            <p className="text-[11px] text-slate-400">
              Nambur, Guntur, Andhra Pradesh, India.
            </p>
            <p className="text-[11px] text-blue-300 font-semibold">
              B.Tech Academic Project – Seminar Registration & Management System
            </p>
            <p className="text-[10px] text-slate-400 font-mono leading-relaxed pt-1">
              Designed following Software Development Life Cycle (SDLC) principles:
              <br />
              Communication | Planning | Modeling | Construction | Testing | Deployment
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2.5">
              Stakeholder Portals
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button
                  onClick={() => setActiveTab('browse')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Student & Public Seminar Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('my-registrations')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Participant Passes & Verification
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('organizer')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Organizer & Faculty Convener Console
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('admin')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Dean & System Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2.5">
              SDLC Verification
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button
                  onClick={() => setActiveTab('sdlc-docs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Run Test Cases TC01-TC12
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('sdlc-docs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  3-Layer Architecture Diagram
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('sdlc-docs')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Relational DB Entities (Section 3.4)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2.5">
              Campus Contact & Venue
            </h4>
            <p className="text-[11px] leading-relaxed text-slate-300">
              Vasireddy Venkatadri International Technological University (VVITU), Nambur, Guntur, Andhra Pradesh, India.
            </p>
            <div className="mt-2.5 space-y-1 text-[11px] font-mono">
              <p className="text-blue-300">
                Helpdesk: +91 863 2293333 <span className="text-[10px] text-slate-400 font-sans">(Demo Helpline)</span>
              </p>
              <p className="text-slate-300">
                Email: info.seminars@vvitu.edu.in <span className="text-[10px] text-slate-400 font-sans">(Demo Support)</span>
              </p>
              <p className="text-[10px] text-slate-400 font-sans italic">
                * Demonstration contact details editable by administrator
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 mt-8 border-t border-blue-950/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>© 2026 Vasireddy Venkatadri International Technological University (VVITU). All rights reserved.</p>
          <p className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Role-Based Access Control • Data Integrity Protected</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
