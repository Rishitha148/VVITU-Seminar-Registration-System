import React from 'react';
import { Seminar } from '../types';
import { useApp } from '../context/AppContext';
import { downloadIcsFile } from '../utils/icsGenerator';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  User,
  Users,
  Award,
  BookOpen,
  CheckCircle2,
  CalendarPlus,
  ShieldCheck,
  Building,
  Check,
} from 'lucide-react';

interface SeminarDetailModalProps {
  seminar: Seminar | null;
  onClose: () => void;
  onRegister: (seminar: Seminar) => void;
  onViewPass?: (registrationId: string) => void;
}

export const SeminarDetailModal: React.FC<SeminarDetailModalProps> = ({
  seminar,
  onClose,
  onRegister,
  onViewPass,
}) => {
  const { currentUser, registrations } = useApp();

  if (!seminar) return null;

  const seatsLeft = Math.max(0, seminar.seat_limit - seminar.registered_count);
  const isFull = seatsLeft === 0;
  const isClosed = seminar.status === 'Closed' || isFull;

  const userReg = currentUser
    ? registrations.find(
        (r) =>
          r.seminar_id === seminar.seminar_id &&
          r.user_email.toLowerCase() === currentUser.email.toLowerCase() &&
          r.registration_status !== 'Cancelled'
      )
    : null;

  const handleDownloadCalendar = () => {
    downloadIcsFile(
      seminar.title,
      seminar.description,
      seminar.venue,
      seminar.seminar_date,
      seminar.start_time,
      seminar.end_time
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Header Banner */}
        <div className={`p-6 sm:p-8 bg-gradient-to-r ${seminar.banner_gradient} text-white relative`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md">
              {seminar.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 backdrop-blur-md">
              {seminar.department}
            </span>
            <span className="ml-auto text-sm font-extrabold px-3 py-1 rounded-full bg-amber-400 text-slate-950">
              {seminar.fee_inr === 0 ? 'FREE ENTRY' : `REGISTRATION FEE: ₹${seminar.fee_inr}`}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white mb-3">
            {seminar.title}
          </h2>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-slate-200">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-300" />
              <span>{seminar.seminar_date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-300" />
              <span>{seminar.start_time} to {seminar.end_time}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-300" />
              <span>{seminar.venue}</span>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-semibold text-slate-400 uppercase">Available Seats</p>
              <p className={`text-xl font-black ${seatsLeft <= 5 ? 'text-rose-600' : 'text-slate-900'}`}>
                {seatsLeft} <span className="text-xs font-normal text-slate-500">/ {seminar.seat_limit}</span>
              </p>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-semibold text-slate-400 uppercase">Registration Status</p>
              <p className="text-sm font-bold text-slate-900 mt-1 flex items-center gap-1">
                {isClosed ? (
                  <span className="text-rose-600 font-extrabold">Closed / Full</span>
                ) : (
                  <span className="text-emerald-600 font-extrabold">Open for Registration</span>
                )}
              </p>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-semibold text-slate-400 uppercase">Registration Deadline</p>
              <p className="text-sm font-bold text-slate-900 mt-1">{seminar.registration_deadline}</p>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <p className="text-[11px] font-semibold text-slate-400 uppercase">E-Certificate</p>
              <p className="text-sm font-bold text-slate-900 mt-1 flex items-center gap-1">
                <Award className="w-4 h-4 text-amber-500" />
                <span>Provided</span>
              </p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-600" />
              Seminar Overview
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed">{seminar.description}</p>
          </div>

          {/* Speaker Bio */}
          <div className="bg-blue-50/60 p-5 rounded-2xl border border-blue-100">
            <h4 className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <User className="w-4 h-4 text-blue-700" />
              Distinguished Resource Person / Speaker
            </h4>
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-blue-700 text-white font-black text-lg flex items-center justify-center shrink-0 shadow-sm">
                {seminar.speaker.charAt(0)}
              </div>
              <div className="space-y-1">
                <h5 className="font-extrabold text-slate-900 text-base">{seminar.speaker}</h5>
                <p className="text-xs font-semibold text-blue-800">{seminar.speaker_designation}</p>
                <p className="text-xs text-slate-600 font-medium">{seminar.speaker_organization}</p>
                {seminar.speaker_bio && (
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed italic">{seminar.speaker_bio}</p>
                )}
                <div className="mt-2.5 inline-block text-[10px] text-slate-500 bg-white/70 px-2 py-0.5 rounded border border-blue-200">
                  Demo educational profile for academic project simulation • Not an external institutional collaboration.
                </div>
              </div>
            </div>
          </div>

          {/* Key Topics & Takeaways */}
          {seminar.key_takeaways && seminar.key_takeaways.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Key Topics & Learning Outcomes
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                {seminar.key_takeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Prerequisites */}
          {seminar.prerequisites && seminar.prerequisites.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Target Audience & Prerequisites
              </h4>
              <div className="flex flex-wrap gap-2">
                {seminar.prerequisites.map((req, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium border border-slate-200"
                  >
                    • {req}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Organizer Info */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Building className="w-4 h-4 text-slate-400" />
              <span>
                Convened by <strong className="text-slate-800">{seminar.organizer_name}</strong> ({seminar.department}, VVITU Campus)
              </span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>VVITU Academic Event • Event ID: {seminar.seminar_id}</span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleDownloadCalendar}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer shadow-2xs"
          >
            <CalendarPlus className="w-4 h-4 text-blue-600" />
            <span>Add to Calendar (.ics)</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              Close
            </button>

            {userReg ? (
              <button
                onClick={() => {
                  onClose();
                  if (onViewPass) onViewPass(userReg.registration_id);
                }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>View Registration Pass ({userReg.registration_id})</span>
              </button>
            ) : isClosed ? (
              <button
                disabled
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-slate-400 bg-slate-200 cursor-not-allowed"
              >
                {isFull ? 'Seats Full' : 'Registration Closed'}
              </button>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onRegister(seminar);
                }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-md shadow-blue-700/20 transition-all cursor-pointer"
              >
                <span>Register for this Seminar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
