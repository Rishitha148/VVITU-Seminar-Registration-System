import React, { useState, useEffect } from 'react';
import { Seminar, ParticipantType, Registration } from '../types';
import { useApp } from '../context/AppContext';
import confetti from 'canvas-confetti';
import {
  X,
  User,
  Mail,
  Phone,
  Building,
  GraduationCap,
  Briefcase,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface RegistrationModalProps {
  seminar: Seminar | null;
  onClose: () => void;
  onSuccess: (registration: Registration) => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  seminar,
  onClose,
  onSuccess,
}) => {
  const { currentUser, registerForSeminar } = useApp();

  const [participantType, setParticipantType] = useState<ParticipantType>(
    currentUser?.participant_type || 'Student'
  );
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 ');
  const [rollNumber, setRollNumber] = useState(currentUser?.roll_number || '');
  const [department, setDepartment] = useState(
    currentUser?.department || 'Computer Science & Engineering'
  );
  const [semester, setSemester] = useState(currentUser?.semester || 'Semester 6');
  const [institution, setInstitution] = useState(
    currentUser?.institution || 'Vasireddy Venkatadri International Technological University (VVITU)'
  );
  const [designation, setDesignation] = useState(currentUser?.designation || '');
  const [idProofType, setIdProofType] = useState('College ID Card');

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
      setPhone(currentUser.phone);
      if (currentUser.participant_type) setParticipantType(currentUser.participant_type);
      if (currentUser.roll_number) setRollNumber(currentUser.roll_number);
      if (currentUser.department) setDepartment(currentUser.department);
      if (currentUser.semester) setSemester(currentUser.semester);
      if (currentUser.institution) setInstitution(currentUser.institution);
      if (currentUser.designation) setDesignation(currentUser.designation);
    }
  }, [currentUser]);

  if (!seminar) return null;

  const seatsLeft = Math.max(0, seminar.seat_limit - seminar.registered_count);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);

    // Call context register method (which validates seat limits, email, Indian phone format, duplicate checks)
    const result = registerForSeminar(seminar.seminar_id, {
      name,
      email,
      phone,
      participant_type: participantType,
      roll_or_emp_id: participantType === 'Student' ? rollNumber : designation,
      institution,
      department,
    });

    setIsSubmitting(false);

    if (result.success && result.registration) {
      // Trigger festive celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
      onSuccess(result.registration);
    } else {
      setFormError(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-[#0f274a] text-white p-6 sm:p-7 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-blue-500/30 text-blue-200 border border-blue-400/30">
              Participant Registration Form
            </span>
            <span className="text-xs text-slate-300">
              • Available Seats: <strong className="text-emerald-400">{seatsLeft}</strong>
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
            {seminar.title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-blue-200">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-blue-300" />
              <span>{seminar.seminar_date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-300" />
              <span>{seminar.start_time} - {seminar.end_time}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-300" />
              <span className="truncate max-w-[200px]">{seminar.venue}</span>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-5">
          {formError && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm animate-in fade-in">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Registration Validation Failed</p>
                <p className="mt-0.5 text-rose-700">{formError}</p>
              </div>
            </div>
          )}

          {/* Participant Type Selector: Student vs External (as required by prompt) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Registration Category *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setParticipantType('Student');
                  if (!institution.includes('VVITU')) {
                    setInstitution('Vasireddy Venkatadri International Technological University (VVITU)');
                  }
                }}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  participantType === 'Student'
                    ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-500/20'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>College Student</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setParticipantType('External');
                  if (institution.includes('VVITU')) {
                    setInstitution('');
                  }
                }}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  participantType === 'External'
                    ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-500/20'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Briefcase className="w-4 h-4 text-blue-600" />
                <span>External Participant / Professional</span>
              </button>
            </div>
          </div>

          {/* Core Personal Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name (Indian Format) *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Aarav Kumar / Ananya Iyer"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  placeholder="e.g. student@vvitu.edu.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number (+91 Indian Format) *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">10-digit mobile number with or without +91</p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Institution / Organization *
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder={participantType === 'Student' ? 'Vasireddy Venkatadri International Technological University (VVITU)' : 'Company or University name'}
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Category specific fields */}
          {participantType === 'Student' ? (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Roll No. / USN *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 21BCE1042"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Department *
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                >
                  <option value="Computer Science & Engineering">Computer Science & Engg</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Electronics & Communication Engg">Electronics & Comm Engg</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="AI & Data Science">AI & Data Science</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Semester *
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                >
                  <option value="Semester 1">Semester 1</option>
                  <option value="Semester 3">Semester 3</option>
                  <option value="Semester 5">Semester 5</option>
                  <option value="Semester 6">Semester 6</option>
                  <option value="Semester 7">Semester 7</option>
                  <option value="Semester 8">Semester 8</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Designation / Role *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Software Engineer / Research Scholar"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Verification ID Proof
                </label>
                <select
                  value={idProofType}
                  onChange={(e) => setIdProofType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                >
                  <option value="Company Employee ID">Company Employee ID</option>
                  <option value="Institutional Faculty ID">Institutional Faculty ID</option>
                  <option value="Aadhaar Card">Aadhaar Card (Govt of India)</option>
                  <option value="Other Govt Photo ID">Other Govt Photo ID</option>
                </select>
              </div>
            </div>
          )}

          {/* Registration Summary & Payment note */}
          <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-blue-900">Total Registration Amount:</p>
              <p className="text-lg font-extrabold text-blue-900">
                {seminar.fee_inr === 0 ? 'FREE (Sponsored by VVITU Academic Affairs)' : `₹${seminar.fee_inr} (Inclusive of GST)`}
              </p>
            </div>
            <div className="text-right text-[11px] text-blue-700 font-medium">
              <span className="flex items-center gap-1 justify-end">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Instant E-Pass Generation</span>
              </span>
              <span>Unique ID: Format SR2026XXX</span>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-md shadow-blue-700/20 transition-all cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Validating...' : 'Confirm & Generate Pass'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
