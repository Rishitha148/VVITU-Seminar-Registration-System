import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Registration, Feedback } from '../types';
import {
  Ticket,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Ban,
  Star,
  Printer,
  ChevronRight,
  Sparkles,
  Building,
  User,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';

interface ParticipantDashboardProps {
  onOpenPass: (reg: Registration) => void;
  onBrowseSeminars: () => void;
}

export const ParticipantDashboard: React.FC<ParticipantDashboardProps> = ({
  onOpenPass,
  onBrowseSeminars,
}) => {
  const { currentUser, registrations, cancelRegistration, submitFeedback, feedbacks } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'active' | 'past' | 'cancelled'>('active');
  const [feedbackModalReg, setFeedbackModalReg] = useState<Registration | null>(null);
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');
  const [contentQuality, setContentQuality] = useState(5);
  const [speakerKnowledge, setSpeakerKnowledge] = useState(5);
  const [venueOrg, setVenueOrg] = useState(5);

  if (!currentUser) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <Ticket className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-800">Please Sign In</h2>
        <p className="text-slate-500 text-sm mt-1 max-w-md mx-auto">
          Sign in or switch to a participant account from the top bar to view your registrations, admission passes, and event history.
        </p>
      </div>
    );
  }

  // Filter registrations for the current user
  const userRegs = registrations.filter(
    (r) =>
      r.user_email.toLowerCase() === currentUser.email.toLowerCase() ||
      r.user_id === currentUser.user_id
  );

  const activeRegistrations = userRegs.filter((r) => r.registration_status === 'Registered');
  const attendedRegistrations = userRegs.filter((r) => r.registration_status === 'Attended');
  const cancelledRegistrations = userRegs.filter((r) => r.registration_status === 'Cancelled');

  const displayedList =
    activeSubTab === 'active'
      ? activeRegistrations
      : activeSubTab === 'past'
      ? attendedRegistrations
      : cancelledRegistrations;

  const totalFeePaid = userRegs
    .filter((r) => r.registration_status !== 'Cancelled')
    .reduce((acc, curr) => acc + (curr.fee_paid_inr || 0), 0);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackModalReg) return;

    submitFeedback({
      user_id: currentUser.user_id,
      user_name: currentUser.name,
      seminar_id: feedbackModalReg.seminar_id,
      rating,
      comments,
      aspects: {
        content_quality: contentQuality,
        speaker_knowledge: speakerKnowledge,
        venue_organization: venueOrg,
      },
    });

    setFeedbackModalReg(null);
    setComments('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Participant Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-2xl font-black text-white">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/20">
                  {currentUser.participant_type || 'Participant'} Portal
                </span>
                {currentUser.is_demo_account && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                    Demo Student Profile
                  </span>
                )}
                <span className="text-xs text-slate-300">
                  Roll: {currentUser.roll_number || currentUser.user_id}
                </span>
                <span className="text-xs text-slate-400">• Academic Year 2026–2027</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
                {currentUser.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                {currentUser.institution} • {currentUser.department || 'General'} • Nambur, Guntur
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-bold uppercase text-slate-300">Active Passes</p>
              <p className="text-xl font-black text-white">{activeRegistrations.length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-bold uppercase text-slate-300">Attended</p>
              <p className="text-xl font-black text-emerald-300">{attendedRegistrations.length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10">
              <p className="text-[10px] font-bold uppercase text-slate-300">Fees Paid</p>
              <p className="text-xl font-black text-amber-300">₹{totalFeePaid}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('active')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'active'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Confirmed Passes ({activeRegistrations.length})
          </button>

          <button
            onClick={() => setActiveSubTab('past')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'past'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Attended & Feedback ({attendedRegistrations.length})
          </button>

          <button
            onClick={() => setActiveSubTab('cancelled')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeSubTab === 'cancelled'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Cancelled ({cancelledRegistrations.length})
          </button>
        </div>

        <button
          onClick={onBrowseSeminars}
          className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
        >
          <span>Explore More Seminars</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Registrations List */}
      {displayedList.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
          <Ticket className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">No Registrations in this view</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto mb-5">
            {activeSubTab === 'active'
              ? 'You have not registered for any upcoming seminars yet. Check out available sessions!'
              : activeSubTab === 'past'
              ? 'No attended seminar records found.'
              : 'No cancelled registrations.'}
          </p>
          <button
            onClick={onBrowseSeminars}
            className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs shadow-xs cursor-pointer inline-flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Browse Seminars</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {displayedList.map((reg) => {
            const hasFeedback = feedbacks.some(
              (f) => f.seminar_id === reg.seminar_id && f.user_id === currentUser.user_id
            );

            return (
              <div
                key={reg.registration_id}
                className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Status & Registration ID */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-black px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                      PASS ID: {reg.registration_id}
                    </span>

                    <span
                      className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                        reg.registration_status === 'Registered'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : reg.registration_status === 'Attended'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {reg.registration_status}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 line-clamp-2 leading-snug mb-3">
                    {reg.seminar_title}
                  </h3>

                  {/* Metadata */}
                  <div className="space-y-1.5 text-xs text-slate-600 mb-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{reg.seminar_date}</span>
                      <span className="text-slate-300">•</span>
                      <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{reg.seminar_time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span className="line-clamp-1">{reg.venue}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-[11px] text-slate-500">
                      <span>Registered on {reg.registration_date}</span>
                      <span className="font-bold text-slate-700">Fee: ₹{reg.fee_paid_inr}</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => onOpenPass(reg)}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>View / Print Pass</span>
                  </button>

                  {reg.registration_status === 'Registered' && (
                    <button
                      onClick={() => {
                        if (
                          confirm(
                            `Cancel registration for ${reg.seminar_title}? Your seat will be released immediately.`
                          )
                        ) {
                          cancelRegistration(reg.registration_id);
                        }
                      }}
                      className="px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}

                  {reg.registration_status === 'Attended' && (
                    <button
                      onClick={() => setFeedbackModalReg(reg)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        hasFeedback
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-slate-900 text-white hover:bg-black'
                      }`}
                    >
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span>{hasFeedback ? 'Feedback Submitted' : 'Rate & Review'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Feedback Modal (PPT Section 3.4 FEEDBACK table) */}
      {feedbackModalReg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
                  Seminar Feedback
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  {feedbackModalReg.seminar_title}
                </h3>
              </div>
              <button
                onClick={() => setFeedbackModalReg(null)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <Ban className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              {/* Star Rating */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Overall Rating *
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 text-2xl transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm font-black text-slate-700">{rating} / 5</span>
                </div>
              </div>

              {/* Sub-aspects */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700">Content Quality & Depth</span>
                  <select
                    value={contentQuality}
                    onChange={(e) => setContentQuality(Number(e.target.value))}
                    className="bg-white border border-slate-200 rounded px-2 py-1 text-xs"
                  >
                    <option value={5}>Excellent (5/5)</option>
                    <option value={4}>Good (4/5)</option>
                    <option value={3}>Average (3/5)</option>
                    <option value={2}>Needs Improvement</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700">Speaker Knowledge & Delivery</span>
                  <select
                    value={speakerKnowledge}
                    onChange={(e) => setSpeakerKnowledge(Number(e.target.value))}
                    className="bg-white border border-slate-200 rounded px-2 py-1 text-xs"
                  >
                    <option value={5}>Outstanding (5/5)</option>
                    <option value={4}>Very Good (4/5)</option>
                    <option value={3}>Satisfactory</option>
                  </select>
                </div>
              </div>

              {/* Comments */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Participant Comments & Suggestions
                </label>
                <textarea
                  required
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Share what you liked, key takeaways, and suggestions for future sessions..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setFeedbackModalReg(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer shadow-xs"
                >
                  Submit Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
