import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  ShieldCheck,
  Users,
  Calendar,
  Ticket,
  Printer,
  Download,
  AlertCircle,
  Building,
  TrendingUp,
  Award,
  CheckCircle2,
  Lock,
  Unlock,
  UserCheck,
  Layers,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    users,
    seminars,
    registrations,
    exportParticipantsCsv,
    showNotification,
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<'analytics' | 'users' | 'reports'>('analytics');
  const [userRoleFilter, setUserRoleFilter] = useState<string>('All');

  // Check authorization
  const isAuthorized =
    currentUser &&
    (currentUser.role === 'Administrator' || currentUser.role === 'Faculty/HOD');

  if (!isAuthorized) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mx-auto mb-4">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Administrator & HOD Access Only</h2>
        <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
          This central administrative console is restricted to Institutional Deans, HODs, and IT Systems Administrators. Switch to <strong>Srikanth Nambiar</strong> (Admin) or <strong>Prof. Meenakshi Sundaram</strong> (HOD) via the top role switcher.
        </p>
      </div>
    );
  }

  // System Analytics
  const totalSeminars = seminars.length;
  const totalCapacity = seminars.reduce((acc, s) => acc + s.seat_limit, 0);
  const totalBooked = seminars.reduce((acc, s) => acc + s.registered_count, 0);
  const totalAvailableSeats = Math.max(0, totalCapacity - totalBooked);
  const totalRegistrations = registrations.length;
  const activeRegistrations = registrations.filter((r) => r.registration_status !== 'Cancelled').length;
  const attendedRegistrations = registrations.filter((r) => r.registration_status === 'Attended').length;
  const cancelledRegistrations = registrations.filter((r) => r.registration_status === 'Cancelled').length;
  const overallOccupancy = totalCapacity > 0 ? Math.round((totalBooked / totalCapacity) * 100) : 0;
  const totalFeesCollected = registrations
    .filter((r) => r.registration_status !== 'Cancelled')
    .reduce((sum, r) => sum + r.fee_paid_inr, 0);

  // Department-wise summary
  const departments = Array.from(new Set(seminars.map((s) => s.department)));
  const deptStats = departments.map((dept) => {
    const deptSeminars = seminars.filter((s) => s.department === dept);
    const deptCapacity = deptSeminars.reduce((acc, s) => acc + s.seat_limit, 0);
    const deptBooked = deptSeminars.reduce((acc, s) => acc + s.registered_count, 0);
    return {
      department: dept,
      seminarCount: deptSeminars.length,
      capacity: deptCapacity,
      booked: deptBooked,
      percent: deptCapacity > 0 ? Math.round((deptBooked / deptCapacity) * 100) : 0,
    };
  });

  const filteredUsers = users.filter((u) => {
    if (userRoleFilter === 'All') return true;
    return u.role === userRoleFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Executive Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/30 text-purple-200 border border-purple-400/20">
              Institutional Governance
            </span>
            <span className="text-xs text-slate-300">
              User: <strong>{currentUser.name}</strong> ({currentUser.role})
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
            Institutional Administration & Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Comprehensive oversight across college departments, resource utilization, participant records, and system settings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => exportParticipantsCsv()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-colors cursor-pointer border border-white/10"
          >
            <Download className="w-4 h-4" />
            <span>Master CSV Export</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-900/30 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
        <button
          onClick={() => setActiveAdminTab('analytics')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeAdminTab === 'analytics'
              ? 'bg-purple-700 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          System Analytics & Capacity
        </button>

        <button
          onClick={() => setActiveAdminTab('users')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeAdminTab === 'users'
              ? 'bg-purple-700 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          User Accounts & Roles ({users.length})
        </button>

        <button
          onClick={() => setActiveAdminTab('reports')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeAdminTab === 'reports'
              ? 'bg-purple-700 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          SDLC Report Generation (PPT 4.5)
        </button>
      </div>

      {/* Tab 1: Analytics */}
      {activeAdminTab === 'analytics' && (
        <div className="space-y-6">
          {/* Key KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Total Seminars</span>
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-3xl font-black text-slate-900">{totalSeminars}</p>
              <p className="text-xs text-slate-500 mt-1">Across VVITU engineering blocks (Nambur Campus)</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Active Registrations</span>
                <Ticket className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-3xl font-black text-emerald-700">{activeRegistrations}</p>
              <p className="text-xs text-slate-500 mt-1">{attendedRegistrations} already checked in</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Available Seats</span>
                <Users className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-3xl font-black text-purple-700">{totalAvailableSeats}</p>
              <p className="text-xs text-slate-500 mt-1">Total Capacity: {totalCapacity} seats</p>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider">Gross Fee Revenue</span>
                <TrendingUp className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-3xl font-black text-amber-700">₹{totalFeesCollected}</p>
              <p className="text-xs text-slate-500 mt-1">{cancelledRegistrations} cancelled refunds processed</p>
            </div>
          </div>

          {/* Department-wise Utilization Breakdown */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-base font-extrabold text-slate-900 mb-1">
              Department-wise Seat Utilization & Registration Capacity
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Live tracking of seminar registrations compared against institutional auditorium allocations.
            </p>

            <div className="space-y-4">
              {deptStats.map((item, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 mb-1.5">
                    <span className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-blue-600" />
                      <span>{item.department}</span>
                      <span className="text-xs font-normal text-slate-500">
                        ({item.seminarCount} seminar{item.seminarCount > 1 ? 's' : ''})
                      </span>
                    </span>
                    <span>
                      {item.booked} / {item.capacity} seats ({item.percent}%)
                    </span>
                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.percent >= 90
                          ? 'bg-rose-500'
                          : item.percent >= 70
                          ? 'bg-amber-500'
                          : 'bg-blue-600'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: User Directory & Roles */}
      {activeAdminTab === 'users' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Institutional User Directory & Role-Based Access Control
              </h3>
              <p className="text-xs text-slate-500">
                Manage participants, faculty conveners, HODs, and system administrators.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Filter Role:</span>
              <select
                value={userRoleFilter}
                onChange={(e) => setUserRoleFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 font-medium"
              >
                <option value="All">All Roles</option>
                <option value="Participant">Participant</option>
                <option value="Organizer">Organizer</option>
                <option value="Faculty/HOD">Faculty/HOD</option>
                <option value="Administrator">Administrator</option>
              </select>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">User ID</th>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Phone (+91)</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4">Affiliation / Dept</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((user) => (
                  <tr key={user.user_id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-slate-500">{user.user_id}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{user.name}</td>
                    <td className="py-3 px-4 text-slate-600">{user.email}</td>
                    <td className="py-3 px-4 text-slate-600 font-mono">{user.phone}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                          user.role === 'Administrator'
                            ? 'bg-purple-100 text-purple-800'
                            : user.role === 'Organizer'
                            ? 'bg-amber-100 text-amber-800'
                            : user.role === 'Faculty/HOD'
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      <p className="line-clamp-1">{user.institution}</p>
                      <p className="text-[11px] text-slate-400">
                        {user.roll_number ? `Roll: ${user.roll_number}` : user.department}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: SDLC Report Generation (PPT Section 4.5) */}
      {activeAdminTab === 'reports' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                  Documentation Section 4.5 Compliance
                </span>
              </div>
              <h3 className="text-xl font-black text-slate-900 mt-1">
                Official Seminar & Participant Report Summary
              </h3>
              <p className="text-xs text-slate-500">
                Detailed audit report of seminar capacity, registrations, available seats, and cancellations.
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-black text-white transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Audit Report</span>
            </button>
          </div>

          {/* Seminar-wise report table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Seminar Code & Title</th>
                  <th className="py-3 px-4">Convener / Dept</th>
                  <th className="py-3 px-4">Configured Limit</th>
                  <th className="py-3 px-4">Active Regs</th>
                  <th className="py-3 px-4">Available Seats</th>
                  <th className="py-3 px-4">Cancelled</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {seminars.map((sem) => {
                  const sRegs = registrations.filter((r) => r.seminar_id === sem.seminar_id);
                  const active = sRegs.filter((r) => r.registration_status !== 'Cancelled').length;
                  const cancelled = sRegs.filter((r) => r.registration_status === 'Cancelled').length;
                  const available = Math.max(0, sem.seat_limit - sem.registered_count);

                  return (
                    <tr key={sem.seminar_id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4">
                        <span className="font-mono font-bold text-blue-900 block text-[11px]">
                          {sem.seminar_id}
                        </span>
                        <span className="font-extrabold text-slate-900">{sem.title}</span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <p className="font-medium text-slate-800">{sem.organizer_name}</p>
                        <p className="text-[11px] text-slate-400">{sem.department}</p>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900">{sem.seat_limit}</td>
                      <td className="py-3.5 px-4 font-bold text-blue-700">{active}</td>
                      <td className="py-3.5 px-4 font-bold text-emerald-700">{available}</td>
                      <td className="py-3.5 px-4 font-bold text-rose-600">{cancelled}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            sem.status === 'Open'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}
                        >
                          {sem.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
