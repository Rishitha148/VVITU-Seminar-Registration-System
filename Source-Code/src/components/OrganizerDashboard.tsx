import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Seminar, Registration } from '../types';
import {
  PlusCircle,
  Users,
  Calendar,
  Clock,
  MapPin,
  Download,
  Search,
  CheckCircle2,
  XCircle,
  FileSpreadsheet,
  Edit,
  Trash2,
  Lock,
  Unlock,
  Building,
  User,
  Filter,
  Sparkles,
  Award,
  AlertTriangle,
} from 'lucide-react';

export const OrganizerDashboard: React.FC = () => {
  const {
    currentUser,
    seminars,
    registrations,
    createSeminar,
    updateSeminar,
    toggleSeminarStatus,
    deleteSeminar,
    markAttendance,
    exportParticipantsCsv,
    showNotification,
  } = useApp();

  const [selectedSeminarId, setSelectedSeminarId] = useState<string>(
    seminars[0]?.seminar_id || ''
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Registered' | 'Attended' | 'Cancelled'>('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingSeminar, setEditingSeminar] = useState<Seminar | null>(null);

  // Form states for creating/editing seminar
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [speaker, setSpeaker] = useState('');
  const [speakerDesignation, setSpeakerDesignation] = useState('');
  const [speakerOrg, setSpeakerOrg] = useState('');
  const [seminarDate, setSeminarDate] = useState('2026-12-25');
  const [startTime, setStartTime] = useState('10:00 AM');
  const [endTime, setEndTime] = useState('01:00 PM');
  const [venue, setVenue] = useState('Main Auditorium, VVITU Campus');
  const [seatLimit, setSeatLimit] = useState(100);
  const [deadline, setDeadline] = useState('2026-12-24');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [category, setCategory] = useState<Seminar['category']>('Artificial Intelligence');
  const [feeInr, setFeeInr] = useState(0);

  // Check role authorization (TC12)
  const isAuthorized =
    currentUser &&
    (currentUser.role === 'Organizer' ||
      currentUser.role === 'Administrator' ||
      currentUser.role === 'Faculty/HOD');

  if (!isAuthorized) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Access Restricted</h2>
        <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
          The Organizer Portal requires Organizer or Administrator role. Use the quick role switcher in the top bar to select <strong>Dr. Rajesh K. Sharma</strong> (Organizer).
        </p>
      </div>
    );
  }

  const currentSeminar = seminars.find((s) => s.seminar_id === selectedSeminarId) || seminars[0];

  // Registrations for the selected seminar
  const seminarRegistrations = registrations.filter(
    (r) => r.seminar_id === (currentSeminar ? currentSeminar.seminar_id : '')
  );

  const filteredRegistrations = seminarRegistrations.filter((r) => {
    const matchesSearch =
      r.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.registration_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.roll_or_emp_id && r.roll_or_emp_id.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || r.registration_status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate metrics
  const totalRegistrations = seminarRegistrations.length;
  const activeRegistrations = seminarRegistrations.filter((r) => r.registration_status !== 'Cancelled').length;
  const attendedRegistrations = seminarRegistrations.filter((r) => r.registration_status === 'Attended').length;
  const cancelledRegistrations = seminarRegistrations.filter((r) => r.registration_status === 'Cancelled').length;
  const availableSeats = currentSeminar ? Math.max(0, currentSeminar.seat_limit - currentSeminar.registered_count) : 0;
  const totalRevenue = seminarRegistrations
    .filter((r) => r.registration_status !== 'Cancelled')
    .reduce((sum, r) => sum + r.fee_paid_inr, 0);

  const handleOpenCreateModal = () => {
    setTitle('');
    setDescription('');
    setSpeaker('');
    setSpeakerDesignation('');
    setSpeakerOrg('');
    setSeminarDate('2026-12-25');
    setStartTime('10:00 AM');
    setEndTime('01:00 PM');
    setVenue('Main Auditorium, VVITU Campus');
    setSeatLimit(100);
    setDeadline('2026-12-24');
    setDepartment('Computer Science & Engineering');
    setCategory('Artificial Intelligence');
    setFeeInr(0);
    setEditingSeminar(null);
    setIsCreateModalOpen(true);
  };

  const handleOpenEditModal = (sem: Seminar) => {
    setEditingSeminar(sem);
    setTitle(sem.title);
    setDescription(sem.description);
    setSpeaker(sem.speaker);
    setSpeakerDesignation(sem.speaker_designation);
    setSpeakerOrg(sem.speaker_organization);
    setSeminarDate(sem.seminar_date);
    setStartTime(sem.start_time);
    setEndTime(sem.end_time);
    setVenue(sem.venue);
    setSeatLimit(sem.seat_limit);
    setDeadline(sem.registration_deadline);
    setDepartment(sem.department);
    setCategory(sem.category);
    setFeeInr(sem.fee_inr);
    setIsCreateModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingSeminar) {
      // Update existing seminar (TC09)
      updateSeminar(editingSeminar.seminar_id, {
        title,
        description,
        speaker,
        speaker_designation: speakerDesignation,
        speaker_organization: speakerOrg,
        seminar_date: seminarDate,
        start_time: startTime,
        end_time: endTime,
        venue,
        seat_limit: Number(seatLimit),
        registration_deadline: deadline,
        department,
        category,
        fee_inr: Number(feeInr),
      });
      setIsCreateModalOpen(false);
    } else {
      // Create new seminar (PPT Section 4.2 & TC04)
      const res = createSeminar({
        title,
        description,
        speaker,
        speaker_designation: speakerDesignation,
        speaker_organization: speakerOrg,
        seminar_date: seminarDate,
        start_time: startTime,
        end_time: endTime,
        venue,
        seat_limit: Number(seatLimit),
        registration_deadline: deadline,
        status: 'Open',
        department,
        category,
        fee_inr: Number(feeInr),
        certificate_provided: true,
        banner_gradient: 'from-blue-700 via-indigo-800 to-slate-900',
        prerequisites: ['Open to all eligible participants'],
        key_takeaways: ['Comprehensive concept review', 'Hands-on live demonstration', 'Interactive Q&A session'],
      });

      if (res.success && res.seminar) {
        setSelectedSeminarId(res.seminar.seminar_id);
        setIsCreateModalOpen(false);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Organizer Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
              Organizer & Coordinator Console
            </span>
            <span className="text-xs text-slate-500">
              Logged in: <strong>{currentUser.name}</strong> ({currentUser.department || 'Academic Affairs'})
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
            Seminar Operations & Roster Management
          </h1>
          <p className="text-xs text-slate-500">
            Publish new seminars, supervise live seat caps, approve or close registrations, and export official attendee lists.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => exportParticipantsCsv(currentSeminar?.seminar_id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>Export Roster (CSV)</span>
          </button>

          <button
            onClick={handleOpenCreateModal}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-md shadow-blue-700/20 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Seminar</span>
          </button>
        </div>
      </div>

      {/* Seminar Selector Carousel / Tabs */}
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
          Select Managed Seminar:
        </label>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {seminars.map((sem) => {
            const isSelected = sem.seminar_id === selectedSeminarId;
            return (
              <button
                key={sem.seminar_id}
                onClick={() => setSelectedSeminarId(sem.seminar_id)}
                className={`flex-shrink-0 text-left p-3.5 rounded-2xl border transition-all cursor-pointer min-w-[260px] max-w-[320px] ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                    {sem.seminar_id}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      sem.status === 'Open'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {sem.status}
                  </span>
                </div>
                <p className="text-xs font-extrabold text-slate-900 line-clamp-1">{sem.title}</p>
                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                  {sem.seminar_date} • {sem.venue.split(',')[0]}
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-600 font-semibold mt-2 pt-2 border-t border-slate-100">
                  <span>Seats: {sem.registered_count}/{sem.seat_limit}</span>
                  <span className="text-blue-700">{Math.round((sem.registered_count / sem.seat_limit) * 100)}% filled</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Seminar Detail Card & Live Capacity Bar (PPT Section 4.5) */}
      {currentSeminar && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800">
                  {currentSeminar.category}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  {currentSeminar.department}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">
                  ID: {currentSeminar.seminar_id}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {currentSeminar.title}
              </h2>
              <p className="text-xs text-slate-600 mt-1">
                Resource Person: <strong>{currentSeminar.speaker}</strong> ({currentSeminar.speaker_organization}) • Venue: <strong>{currentSeminar.venue}</strong>
              </p>
            </div>

            {/* Quick Actions for Selected Seminar */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => toggleSeminarStatus(currentSeminar.seminar_id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  currentSeminar.status === 'Open'
                    ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                }`}
                title="Toggle registration open or closed"
              >
                {currentSeminar.status === 'Open' ? (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Close Registrations</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5" />
                    <span>Re-open Registrations</span>
                  </>
                )}
              </button>

              <button
                onClick={() => handleOpenEditModal(currentSeminar)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit Details</span>
              </button>

              <button
                onClick={() => {
                  if (confirm(`Delete seminar record "${currentSeminar.title}"?`)) {
                    deleteSeminar(currentSeminar.seminar_id);
                  }
                }}
                className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                title="Delete seminar"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Report Metrics Bar (PPT Section 4.5 Report Generation) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Total Capacity</p>
              <p className="text-2xl font-black text-slate-900">{currentSeminar.seat_limit}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Active Registrations</p>
              <p className="text-2xl font-black text-blue-700">{currentSeminar.registered_count}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Available Seats</p>
              <p className={`text-2xl font-black ${availableSeats <= 5 ? 'text-rose-600' : 'text-emerald-600'}`}>
                {availableSeats}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Attended Check-ins</p>
              <p className="text-2xl font-black text-purple-700">{attendedRegistrations}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase">Fees Collected</p>
              <p className="text-2xl font-black text-amber-700">₹{totalRevenue}</p>
            </div>
          </div>

          {/* Participant Roster Table & Search (PPT Section 4.5) */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-700" />
                <h3 className="text-base font-extrabold text-slate-900">
                  Registered Participants List ({filteredRegistrations.length})
                </h3>
              </div>

              {/* Search & Filter Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search name, roll no, ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500 w-48 sm:w-60"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 font-medium"
                >
                  <option value="All">All Statuses</option>
                  <option value="Registered">Registered Only</option>
                  <option value="Attended">Attended Only</option>
                  <option value="Cancelled">Cancelled Only</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Pass ID</th>
                    <th className="py-3 px-4">Participant Name</th>
                    <th className="py-3 px-4">Type & ID</th>
                    <th className="py-3 px-4">Contact (Phone / Email)</th>
                    <th className="py-3 px-4">Institution / Dept</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Attendance Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRegistrations.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        No participant registrations match your filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredRegistrations.map((reg) => (
                      <tr key={reg.registration_id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-blue-900">
                          {reg.registration_id}
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {reg.user_name}
                        </td>
                        <td className="py-3 px-4">
                          <span className="font-semibold text-slate-700">{reg.participant_type}</span>
                          {reg.roll_or_emp_id && (
                            <span className="block text-[11px] text-slate-500 font-mono">
                              {reg.roll_or_emp_id}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          <div>{reg.user_phone}</div>
                          <div className="text-[11px] text-slate-400">{reg.user_email}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          <p className="line-clamp-1">{reg.institution}</p>
                          <p className="text-[11px] text-slate-400">{reg.department || 'General'}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                              reg.registration_status === 'Registered'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : reg.registration_status === 'Attended'
                                ? 'bg-purple-50 text-purple-700 border border-purple-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            {reg.registration_status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          {reg.registration_status !== 'Cancelled' ? (
                            <button
                              onClick={() => markAttendance(reg.registration_id)}
                              className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-colors cursor-pointer ${
                                reg.registration_status === 'Attended'
                                  ? 'bg-purple-100 text-purple-800 hover:bg-purple-200'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {reg.registration_status === 'Attended' ? '✓ Attended' : 'Mark Present'}
                            </button>
                          ) : (
                            <span className="text-[11px] text-slate-400 italic">Seat Released</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Seminar Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95">
            <div className="bg-[#0f274a] text-white p-6 relative">
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>

              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-blue-500/30 text-blue-200">
                {editingSeminar ? 'Edit Seminar Details (TC09)' : 'Publish New Seminar (Section 4.2)'}
              </span>
              <h3 className="text-xl font-black text-white mt-1">
                {editingSeminar ? editingSeminar.title : 'Seminar Creation Form'}
              </h3>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Seminar Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Emerging Trends in Artificial Intelligence"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Description / Abstract *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Comprehensive description of the topics, learning objectives, and seminar schedule..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Speaker Details */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Resource Person / Speaker *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. K. S. Ramanujam"
                    value={speaker}
                    onChange={(e) => setSpeaker(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Designation
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Principal AI Scientist"
                    value={speakerDesignation}
                    onChange={(e) => setSpeakerDesignation(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Organization / Institute
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Demo Guest Speaker Profile"
                    value={speakerOrg}
                    onChange={(e) => setSpeakerOrg(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>
              </div>

              {/* Date, Time, Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Seminar Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={seminarDate}
                    onChange={(e) => setSeminarDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Start Time *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="10:00 AM"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    End Time *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="01:00 PM"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>
              </div>

              {/* Venue & Capacity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Venue / Hall *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Main Auditorium, VVITU Campus"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Seat Limit (Capacity) *
                  </label>
                  <input
                    type="number"
                    required
                    min={5}
                    max={500}
                    value={seatLimit}
                    onChange={(e) => setSeatLimit(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-bold"
                  />
                </div>
              </div>

              {/* Category, Department, Fee */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Department *
                  </label>
                  <input
                    type="text"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
                  >
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Cybersecurity">Cybersecurity</option>
                    <option value="Mechanical & EV">Mechanical & EV</option>
                    <option value="Civil & Sustainable Engineering">Civil & Sustainable Engineering</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Robotics & IoT">Robotics & IoT</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Registration Fee (₹ INR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    placeholder="0 for Free"
                    value={feeInr}
                    onChange={(e) => setFeeInr(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-bold"
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-md shadow-blue-700/20 cursor-pointer"
                >
                  {editingSeminar ? 'Save Changes' : 'Publish Seminar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
