import React from 'react';
import { Seminar } from '../types';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Users,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface SeminarCardProps {
  seminar: Seminar;
  onSelect: (seminar: Seminar) => void;
  onRegister: (seminar: Seminar) => void;
  onViewPass?: (registrationId: string) => void;
}

export const SeminarCard: React.FC<SeminarCardProps> = ({
  seminar,
  onSelect,
  onRegister,
  onViewPass,
}) => {
  const { currentUser, registrations } = useApp();

  const seatsLeft = Math.max(0, seminar.seat_limit - seminar.registered_count);
  const percentFilled = Math.min(100, Math.round((seminar.registered_count / seminar.seat_limit) * 100));
  const isFull = seatsLeft === 0;
  const isClosed = seminar.status === 'Closed' || isFull;

  // Check if current user is already registered
  const userRegistration = currentUser
    ? registrations.find(
        (r) =>
          r.seminar_id === seminar.seminar_id &&
          r.user_email.toLowerCase() === currentUser.email.toLowerCase() &&
          r.registration_status !== 'Cancelled'
      )
    : null;

  // Category color accents
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'Artificial Intelligence':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Cybersecurity':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Mechanical & EV':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Civil & Sustainable':
      case 'Civil & Sustainable Engineering':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      default:
        return 'bg-purple-50 text-purple-700 border-purple-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Card Header Gradient Banner */}
      <div className={`h-3 bg-gradient-to-r ${seminar.banner_gradient || 'from-blue-600 to-indigo-800'}`} />

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Badges row */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${getCategoryTheme(
                seminar.category
              )}`}
            >
              {seminar.category}
            </span>

            <div className="flex items-center gap-1.5">
              {isClosed ? (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                  {isFull ? 'Seats Full' : 'Registration Closed'}
                </span>
              ) : (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Open
                </span>
              )}

              <span className="text-xs font-extrabold px-2 py-0.5 rounded bg-slate-100 text-slate-800">
                {seminar.fee_inr === 0 ? 'FREE' : `₹${seminar.fee_inr}`}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelect(seminar)}
            className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors cursor-pointer line-clamp-2 leading-snug mb-2"
          >
            {seminar.title}
          </h3>

          {/* Speaker */}
          <div className="flex items-start gap-2.5 text-slate-600 mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 mt-0.5">
              <User className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <p className="font-bold text-slate-900">{seminar.speaker}</p>
              <p className="text-slate-500 line-clamp-1">{seminar.speaker_designation}</p>
              <p className="text-[11px] text-blue-600 font-medium line-clamp-1">{seminar.speaker_organization}</p>
            </div>
          </div>

          {/* Key Event Metadata */}
          <div className="space-y-1.5 text-xs text-slate-600 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-medium text-slate-800">{seminar.seminar_date}</span>
              <span className="text-slate-300">•</span>
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{seminar.start_time} - {seminar.end_time}</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="line-clamp-1">{seminar.venue}</span>
            </div>
          </div>
        </div>

        <div>
          {/* Seat Availability Progress Bar (PPT Section 4.5 & 3.5 requirement) */}
          <div className="border-t border-slate-100 pt-3 mb-4">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5 text-slate-600 font-medium">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>Seats Available</span>
              </span>
              <span className="font-bold text-slate-900">
                <span className={seatsLeft <= 5 ? 'text-rose-600' : 'text-emerald-600'}>{seatsLeft}</span> / {seminar.seat_limit} left
              </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  percentFilled >= 95
                    ? 'bg-rose-500'
                    : percentFilled >= 75
                    ? 'bg-amber-500'
                    : 'bg-blue-600'
                }`}
                style={{ width: `${percentFilled}%` }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelect(seminar)}
              className="flex-1 px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer text-center"
            >
              View Details
            </button>

            {userRegistration ? (
              <button
                onClick={() => onViewPass && onViewPass(userRegistration.registration_id)}
                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-xs font-bold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-xl transition-colors cursor-pointer"
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>Pass: {userRegistration.registration_id}</span>
              </button>
            ) : isClosed ? (
              <button
                disabled
                className="flex-1 px-3 py-2 text-xs font-bold text-slate-400 bg-slate-100 rounded-xl cursor-not-allowed text-center"
              >
                {isFull ? 'Seats Full' : 'Closed'}
              </button>
            ) : (
              <button
                onClick={() => onRegister(seminar)}
                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                <span>Register</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
