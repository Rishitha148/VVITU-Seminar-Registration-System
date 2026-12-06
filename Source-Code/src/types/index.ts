/**
 * Seminar Registration System - Type Definitions
 * Based directly on SDLC Project Documentation (Section 3.4 & 3.5)
 */

export type UserRole = 'Participant' | 'Organizer' | 'Faculty/HOD' | 'Administrator';

export type ParticipantType = 'Student' | 'External';

export type SeminarStatus = 'Open' | 'Closed' | 'Draft' | 'Completed';

export type RegistrationStatus = 'Registered' | 'Attended' | 'Cancelled';

export interface User {
  user_id: string;
  name: string;
  email: string;
  phone: string; // Indian mobile format e.g. +91 98765 43210
  role: UserRole;
  account_status: 'Active' | 'Suspended';
  // Participant specific fields
  participant_type?: ParticipantType;
  roll_number?: string; // e.g. 21BCE1042 for students
  department?: string;  // e.g. Computer Science and Engineering
  semester?: string;    // e.g. Semester 6
  institution?: string; // College or Company name
  designation?: string; // For external participants / faculty
  city?: string;
  is_demo_account?: boolean;
}

export interface Organizer {
  organizer_id: string;
  user_id: string;
  department: string;
  designation: string;
  cabin_or_office?: string;
  contact_extension?: string;
}

export interface Seminar {
  seminar_id: string;
  title: string;
  description: string;
  speaker: string;
  speaker_designation: string;
  speaker_organization: string;
  speaker_bio?: string;
  speaker_avatar?: string;
  is_demo_speaker?: boolean;
  seminar_date: string; // YYYY-MM-DD or DD-MM-YYYY
  start_time: string;   // e.g. 10:00 AM
  end_time: string;     // e.g. 01:00 PM
  venue: string;        // e.g. Main Auditorium, VVITU Campus
  seat_limit: number;
  registered_count: number;
  registration_deadline: string; // YYYY-MM-DD
  status: SeminarStatus;
  organizer_id: string;
  organizer_name: string;
  department: string;
  category: 'Artificial Intelligence' | 'Cybersecurity' | 'Robotics & IoT' | 'Software Engineering' | 'Mechanical & EV' | 'Civil & Sustainable Engineering' | 'Civil & Sustainable' | 'BioTech & Healthcare' | 'Career & Leadership';
  fee_inr: number; // 0 for free, or amount in Indian Rupees (₹)
  prerequisites?: string[];
  key_takeaways?: string[];
  certificate_provided: boolean;
  banner_gradient: string;
}

export interface Registration {
  registration_id: string; // e.g. SR2026001
  user_id: string;
  user_name: string;
  user_email: string;
  user_phone: string;
  participant_type: ParticipantType;
  roll_or_emp_id?: string;
  institution: string;
  department?: string;
  seminar_id: string;
  seminar_title: string;
  seminar_date: string;
  seminar_time: string;
  venue: string;
  registration_date: string; // YYYY-MM-DD HH:MM
  registration_status: RegistrationStatus;
  qr_code_token: string;
  fee_paid_inr: number;
  attended_at?: string;
  cancelled_at?: string;
  cancellation_reason?: string;
}

export interface Feedback {
  feedback_id: string;
  user_id: string;
  user_name: string;
  seminar_id: string;
  rating: number; // 1 to 5
  comments: string;
  submitted_date: string;
  aspects?: {
    content_quality: number;
    speaker_knowledge: number;
    venue_organization: number;
  };
}

export interface TestCaseItem {
  test_id: string;
  test_case: string;
  expected_result: string;
  category: 'Auth' | 'Seminar Management' | 'Registration' | 'Reports' | 'Security';
  status?: 'Passed' | 'Failed' | 'Pending';
}
