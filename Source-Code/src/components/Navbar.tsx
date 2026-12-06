import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  Calendar,
  Ticket,
  LayoutDashboard,
  ShieldCheck,
  FileCode2,
  UserCheck,
  ChevronDown,
  LogOut,
  RotateCcw,
  Sparkles,
  Menu,
  X,
  Building2,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';

interface NavbarProps {
  onOpenAuthModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuthModal }) => {
  const {
    currentUser,
    users,
    switchUser,
    logout,
    activeTab,
    setActiveTab,
    resetToDefaults,
    notification,
  } = useApp();

  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Group quick switch demo users
  const studentUser = users.find((u) => u.user_id === 'USR_STUDENT_01');
  const externalUser = users.find((u) => u.user_id === 'USR_EXTERNAL_01');
  const organizerUser = users.find((u) => u.user_id === 'USR_ORGANIZER_01');
  const adminUser = users.find((u) => u.user_id === 'USR_ADMIN_01');

  return (
    <>
      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 max-w-md w-full no-print">
          <div
            className={`flex items-center gap-3 p-4 rounded-xl shadow-xl border backdrop-blur-md transition-all duration-300 ${
              notification.type === 'success'
                ? 'bg-emerald-900/90 text-white border-emerald-500/50 shadow-emerald-950/20'
                : notification.type === 'error'
                ? 'bg-rose-900/90 text-white border-rose-500/50 shadow-rose-950/20'
                : 'bg-slate-900/90 text-white border-blue-500/50 shadow-blue-950/20'
            }`}
          >
            {notification.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
            {notification.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
            {notification.type === 'info' && <Info className="w-5 h-5 text-blue-400 shrink-0" />}
            <p className="text-sm font-medium">{notification.message}</p>
          </div>
        </div>
      )}

      {/* Top Academic Institution Bar */}
      <div className="bg-[#0b1b36] text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-blue-950 flex flex-wrap items-center justify-between no-print">
        <div className="flex items-center gap-2">
          <Building2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span className="font-semibold text-slate-100">Vasireddy Venkatadri International Technological University (VVITU)</span>
          <span className="hidden md:inline text-slate-500">•</span>
          <span className="hidden md:inline text-slate-300">Nambur, Guntur, Andhra Pradesh, India</span>
          <span className="hidden lg:inline text-slate-500">|</span>
          <span className="hidden lg:inline text-blue-300">Department of Academic Affairs</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (confirm('Reset demo data to initial VVITU seminar and registration records?')) {
                resetToDefaults();
              }
            }}
            className="flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            title="Reset to default seed data"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Demo Data</span>
          </button>
          <span className="text-slate-600">|</span>
          <span className="text-amber-400 font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> SDLC-Verified Portal
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and System Branding */}
            <div
              className="flex items-center gap-3.5 cursor-pointer"
              onClick={() => setActiveTab('browse')}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-700 via-indigo-800 to-[#0b1b36] flex flex-col items-center justify-center text-white shadow-md shadow-blue-700/20 font-black border border-blue-600/30">
                <span className="text-[15px] tracking-tight leading-none font-extrabold text-blue-100">VVITU</span>
                <span className="text-[8px] font-bold text-blue-300 tracking-widest mt-0.5">PORTAL</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900">
                    VVITU <span className="text-blue-700">SEMINAR PORTAL</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200">
                    SRMS
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium hidden sm:block">Seminar Registration & Management System • Nambur, Guntur</p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              <button
                onClick={() => setActiveTab('browse')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'browse'
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Calendar className="w-4 h-4" />
                Browse Seminars
              </button>

              <button
                onClick={() => setActiveTab('my-registrations')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'my-registrations'
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Ticket className="w-4 h-4" />
                My Registrations & Passes
              </button>

              <button
                onClick={() => {
                  // If current user is student, we can auto switch to Organizer or allow them to open
                  if (currentUser?.role === 'Participant') {
                    if (organizerUser) switchUser(organizerUser.user_id);
                  }
                  setActiveTab('organizer');
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'organizer'
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                Organizer Portal
                {currentUser?.role === 'Organizer' && (
                  <span className="w-2 h-2 rounded-full bg-blue-600 inline-block"></span>
                )}
              </button>

              <button
                onClick={() => {
                  if (currentUser?.role !== 'Administrator' && currentUser?.role !== 'Faculty/HOD') {
                    if (adminUser) switchUser(adminUser.user_id);
                  }
                  setActiveTab('admin');
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'admin'
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                Admin & HOD
              </button>

              <button
                onClick={() => setActiveTab('sdlc-docs')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'sdlc-docs'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <FileCode2 className="w-4 h-4 text-indigo-600" />
                SDLC & Test Runner
              </button>
            </nav>

            {/* User Profile & Role Switcher */}
            <div className="flex items-center gap-3">
              {currentUser ? (
                <div className="relative">
                  <button
                    onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-xl border border-slate-200 hover:border-blue-400 bg-slate-50 hover:bg-blue-50/50 transition-all cursor-pointer text-left"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-700 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                      {currentUser.name.charAt(0)}
                    </div>
                    <div className="hidden sm:block">
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5 leading-none">
                        <span>{currentUser.name.split(' ')[0]}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            currentUser.role === 'Administrator'
                              ? 'bg-purple-100 text-purple-700'
                              : currentUser.role === 'Organizer'
                              ? 'bg-amber-100 text-amber-800'
                              : currentUser.role === 'Faculty/HOD'
                              ? 'bg-indigo-100 text-indigo-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {currentUser.role}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 truncate max-w-[140px] block mt-0.5">
                        {currentUser.participant_type ? `${currentUser.participant_type} Participant` : currentUser.department || 'Staff'}
                      </span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </button>

                  {/* Dropdown Menu */}
                  {isRoleDropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                      onClick={() => setIsRoleDropdownOpen(false)}
                    >
                      <div className="px-3 py-2.5 bg-slate-50 rounded-xl mb-2 border border-slate-100">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Signed in as</p>
                        <p className="text-sm font-bold text-slate-900">{currentUser.name}</p>
                        <p className="text-xs text-slate-600">{currentUser.email}</p>
                        <p className="text-xs text-blue-700 font-medium mt-1">
                          Role: <span className="font-bold">{currentUser.role}</span>
                          {currentUser.roll_number && ` • Roll: ${currentUser.roll_number}`}
                        </p>
                      </div>

                      {/* Fast Switcher between PPT Actors */}
                      <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Quick Actor Switch (PPT Stakeholders)
                      </p>

                      <div className="space-y-1">
                        {studentUser && (
                          <button
                            onClick={() => switchUser(studentUser.user_id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                              currentUser.user_id === studentUser.user_id
                                ? 'bg-blue-50 text-blue-700 font-bold'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <div>
                              <p className="font-semibold">{studentUser.name}</p>
                              <p className="text-[11px] text-slate-500">Student • Roll: {studentUser.roll_number} (VVITU)</p>
                            </div>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">Demo Student</span>
                          </button>
                        )}

                        {externalUser && (
                          <button
                            onClick={() => switchUser(externalUser.user_id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                              currentUser.user_id === externalUser.user_id
                                ? 'bg-blue-50 text-blue-700 font-bold'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <div>
                              <p className="font-semibold">{externalUser.name}</p>
                              <p className="text-[11px] text-slate-500">External • {externalUser.institution}</p>
                            </div>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">Demo External</span>
                          </button>
                        )}

                        {organizerUser && (
                          <button
                            onClick={() => switchUser(organizerUser.user_id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                              currentUser.user_id === organizerUser.user_id
                                ? 'bg-blue-50 text-blue-700 font-bold'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <div>
                              <p className="font-semibold">{organizerUser.name}</p>
                              <p className="text-[11px] text-slate-500">Organizer • CSE Dept, VVITU</p>
                            </div>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">Demo Organizer</span>
                          </button>
                        )}

                        {adminUser && (
                          <button
                            onClick={() => switchUser(adminUser.user_id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                              currentUser.user_id === adminUser.user_id
                                ? 'bg-blue-50 text-blue-700 font-bold'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <div>
                              <p className="font-semibold">{adminUser.name}</p>
                              <p className="text-[11px] text-slate-500">Administrator • IT Cell, VVITU</p>
                            </div>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-800">Demo Admin</span>
                          </button>
                        )}

                        {adminUser && (
                          <button
                            onClick={() => switchUser(adminUser.user_id)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                              currentUser.user_id === adminUser.user_id
                                ? 'bg-blue-50 text-blue-700 font-bold'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <div>
                              <p className="font-semibold">{adminUser.name}</p>
                              <p className="text-[11px] text-slate-500">Administrator • IT Cell</p>
                            </div>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-800">Admin</span>
                          </button>
                        )}
                      </div>

                      <div className="border-t border-slate-100 mt-2 pt-2 space-y-1">
                        <button
                          onClick={onOpenAuthModal}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
                        >
                          <UserCheck className="w-4 h-4 text-slate-500" />
                          <span>Login as Another User / Register</span>
                        </button>

                        <button
                          onClick={logout}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 text-rose-500" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={onOpenAuthModal}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Login / Register</span>
                </button>
              )}

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1">
            <button
              onClick={() => {
                setActiveTab('browse');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeTab === 'browse' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Browse Seminars
            </button>
            <button
              onClick={() => {
                setActiveTab('my-registrations');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeTab === 'my-registrations' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Ticket className="w-4 h-4" />
              My Registrations & Passes
            </button>
            <button
              onClick={() => {
                if (currentUser?.role === 'Participant' && organizerUser) {
                  switchUser(organizerUser.user_id);
                }
                setActiveTab('organizer');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeTab === 'organizer' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Organizer Portal
            </button>
            <button
              onClick={() => {
                if (currentUser?.role !== 'Administrator' && currentUser?.role !== 'Faculty/HOD' && adminUser) {
                  switchUser(adminUser.user_id);
                }
                setActiveTab('admin');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeTab === 'admin' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Admin & HOD Dashboard
            </button>
            <button
              onClick={() => {
                setActiveTab('sdlc-docs');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold ${
                activeTab === 'sdlc-docs' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              SDLC Project Architecture & Test Runner
            </button>
          </div>
        )}
      </header>
    </>
  );
};
