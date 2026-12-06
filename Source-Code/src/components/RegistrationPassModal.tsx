import React from 'react';
import { Registration } from '../types';
import { useApp } from '../context/AppContext';
import { generateQrMatrix } from '../utils/qrGenerator';
import { downloadIcsFile } from '../utils/icsGenerator';
import {
  X,
  Printer,
  CalendarPlus,
  Ban,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Building2,
  UserCheck,
  ShieldCheck,
  Download,
} from 'lucide-react';

interface RegistrationPassModalProps {
  registration: Registration | null;
  onClose: () => void;
  onCancelRegistration?: (regId: string) => void;
}

export const RegistrationPassModal: React.FC<RegistrationPassModalProps> = ({
  registration,
  onClose,
  onCancelRegistration,
}) => {
  const { cancelRegistration, seminars } = useApp();

  if (!registration) return null;

  const targetSeminar = seminars.find((s) => s.seminar_id === registration.seminar_id);
  const qrMatrix = generateQrMatrix(registration.qr_code_token || registration.registration_id, 25);

  const handlePrint = () => {
    window.print();
  };

  const handleAddToCalendar = () => {
    if (targetSeminar) {
      downloadIcsFile(
        targetSeminar.title,
        targetSeminar.description,
        targetSeminar.venue,
        targetSeminar.seminar_date,
        targetSeminar.start_time,
        targetSeminar.end_time
      );
    }
  };

  const handleCancel = () => {
    if (
      confirm(
        `Are you sure you want to cancel your registration for "${registration.seminar_title}"? This will release your seat for others.`
      )
    ) {
      cancelRegistration(registration.registration_id, 'Participant voluntarily cancelled via portal');
      if (onCancelRegistration) {
        onCancelRegistration(registration.registration_id);
      }
      onClose();
    }
  };

  const isCancelled = registration.registration_status === 'Cancelled';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Top Controls Bar (Hidden during print) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="text-sm font-bold">Official E-Admission Pass</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Print Pass"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Pass Container */}
        <div className="p-6 sm:p-8 bg-gradient-to-b from-slate-50 to-white" id="printable-event-pass">
          {/* Institution Header on Pass */}
          <div className="text-center pb-5 border-b border-dashed border-slate-300">
            <div className="flex items-center justify-center gap-2 text-blue-900 font-extrabold text-xs uppercase tracking-widest mb-1">
              <Building2 className="w-4 h-4 text-blue-700" />
              <span>Vasireddy Venkatadri International Technological University (VVITU)</span>
            </div>
            <p className="text-[11px] text-slate-500 font-semibold">Nambur, Guntur, Andhra Pradesh, India</p>
            <h2 className="text-xl font-black text-slate-900 tracking-tight mt-1">
              SEMINAR ADMISSION PASS
            </h2>
            <p className="text-xs text-slate-500 font-medium">Department of Academic Affairs • VVITU Seminar Portal</p>
          </div>

          {/* Registration ID Banner (PPT Sample: SR2026001) */}
          <div className="my-5 p-3 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Registration ID</p>
              <p className="text-2xl font-black text-blue-950 font-mono tracking-wider">
                {registration.registration_id}
              </p>
            </div>
            <div className="text-right">
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold ${
                  isCancelled
                    ? 'bg-rose-100 text-rose-800 border border-rose-300'
                    : registration.registration_status === 'Attended'
                    ? 'bg-purple-100 text-purple-800 border border-purple-300'
                    : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-current"></span>
                {registration.registration_status}
              </span>
              <p className="text-[10px] text-slate-500 mt-1 font-mono">{registration.registration_date}</p>
            </div>
          </div>

          {/* Seminar Information */}
          <div className="mb-5 space-y-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Seminar Title</p>
            <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
              {registration.seminar_title}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-slate-700">
              <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Seminar Date</span>
                  <strong className="text-slate-900">{registration.seminar_date}</strong>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Timings</span>
                  <strong className="text-slate-900">{registration.seminar_time}</strong>
                </div>
              </div>

              <div className="sm:col-span-2 flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Venue</span>
                  <strong className="text-slate-900">{registration.venue}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Participant Details & QR Code Split */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-dashed border-slate-300">
            {/* Participant Bio */}
            <div className="sm:col-span-2 space-y-2 text-xs">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Participant Information
              </p>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">{registration.user_name}</p>
                <p className="text-slate-600">
                  <span className="font-semibold">{registration.participant_type}:</span>{' '}
                  {registration.roll_or_emp_id ? `ID: ${registration.roll_or_emp_id}` : ''}
                </p>
                <p className="text-slate-600">{registration.institution}</p>
                <p className="text-slate-500 font-mono">{registration.user_email} • {registration.user_phone}</p>
                <div className="mt-2 inline-block px-2.5 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-800">
                  Fee Paid: ₹{registration.fee_paid_inr}
                </div>
              </div>
            </div>

            {/* Sharp QR Code Representation */}
            <div className="flex flex-col items-center justify-center p-3 bg-white rounded-2xl border border-slate-200 shadow-2xs">
              <div className="w-24 h-24 grid grid-cols-25 grid-rows-25 p-1 bg-white border border-slate-300 rounded-lg">
                {qrMatrix.map((row, rIdx) =>
                  row.map((cell, cIdx) => (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      className={cell ? 'bg-black' : 'bg-white'}
                      style={{ width: '100%', height: '100%' }}
                    />
                  ))
                )}
              </div>
              <p className="text-[10px] font-mono font-bold text-slate-400 mt-1.5 uppercase tracking-tighter">
                SCAN AT VENUE
              </p>
            </div>
          </div>

          {/* Pass Footer Security Note */}
          <div className="mt-6 pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400 flex items-center justify-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Digital Token Authenticated by VVITU SRMS Engine • Carry this pass or show on smartphone</span>
          </div>
        </div>

        {/* Action Controls (Hidden during print) */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToCalendar}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4 text-blue-600" />
              <span>Calendar</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 transition-colors cursor-pointer shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Download / Print</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {!isCancelled && (
              <button
                onClick={handleCancel}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
              >
                <Ban className="w-4 h-4" />
                <span>Cancel Registration</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
