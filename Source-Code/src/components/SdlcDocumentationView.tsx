import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileCode2,
  CheckCircle2,
  Play,
  RotateCcw,
  Layers,
  Database,
  ShieldCheck,
  Workflow,
  Sparkles,
  Server,
  Users,
  AlertTriangle,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

export const SdlcDocumentationView: React.FC = () => {
  const { testCases, runTestCase, runAllTests, resetToDefaults } = useApp();

  const [activeSection, setActiveSection] = useState<'tests' | 'architecture' | 'schema' | 'usecases'>('tests');
  const [testResults, setTestResults] = useState<{ [key: string]: string }>({});

  const handleRunSingle = (testId: string) => {
    const res = runTestCase(testId);
    setTestResults((prev) => ({ ...prev, [testId]: res.message }));
  };

  const handleRunAll = () => {
    const newResults: { [key: string]: string } = {};
    testCases.forEach((tc) => {
      const res = runTestCase(tc.test_id);
      newResults[tc.test_id] = res.message;
    });
    setTestResults(newResults);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
              B.Tech Academic Project – Seminar Registration & Management System
            </span>
            <span className="text-xs text-slate-300">VVITU • Nambur, Guntur, Andhra Pradesh</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            System Architecture & Live SDLC Verification Suite
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Live interactive implementation of the 10-page Software Engineering Project Documentation. Explore the 3-Tier architecture, relational schema, and execute automated tests for test cases TC01 through TC12.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleRunAll}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-900/40 transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Run All 12 Test Cases (TC01-TC12)</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
        <button
          onClick={() => setActiveSection('tests')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSection === 'tests'
              ? 'bg-indigo-700 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Interactive Test Runner (Section 5.1)</span>
        </button>

        <button
          onClick={() => setActiveSection('architecture')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSection === 'architecture'
              ? 'bg-indigo-700 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>3-Layer Architecture (Section 3.3)</span>
        </button>

        <button
          onClick={() => setActiveSection('schema')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSection === 'schema'
              ? 'bg-indigo-700 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Database Design (Section 3.4)</span>
        </button>

        <button
          onClick={() => setActiveSection('usecases')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeSection === 'usecases'
              ? 'bg-indigo-700 text-white shadow-xs'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Workflow className="w-4 h-4" />
          <span>Stakeholder Use Cases (Section 3.1)</span>
        </button>
      </div>

      {/* SECTION 1: INTERACTIVE TEST RUNNER (TC01 - TC12) */}
      {activeSection === 'tests' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-mono font-bold text-indigo-700 uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                  Verification Suite (Page 8, Section 5.1)
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  Sample Test Cases Execution Matrix
                </h3>
                <p className="text-xs text-slate-500">
                  Every test case executes live assertions against the application's runtime state. Click "Execute Test" to observe real-time system responses.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600">
                  Passed: {testCases.filter((tc) => tc.status === 'Passed').length} / {testCases.length}
                </span>
              </div>
            </div>

            {/* Test Cases Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Test ID</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Test Case Description</th>
                    <th className="py-3 px-4">Expected Result</th>
                    <th className="py-3 px-4">Execution Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {testCases.map((tc) => {
                    const latestMessage = testResults[tc.test_id];
                    return (
                      <tr key={tc.test_id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-mono font-bold text-indigo-900">
                          {tc.test_id}
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {tc.category}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-900">
                          {tc.test_case}
                          {latestMessage && (
                            <p className="text-[11px] font-mono text-emerald-700 font-normal mt-1 bg-emerald-50 p-1 rounded border border-emerald-200">
                              {latestMessage}
                            </p>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-600">{tc.expected_result}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                              tc.status === 'Passed'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                            {tc.status || 'Ready'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleRunSingle(tc.test_id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer ml-auto"
                          >
                            <Play className="w-3 h-3 fill-indigo-700" />
                            <span>Run Test</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: 3-TIER ARCHITECTURE */}
      {activeSection === 'architecture' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <span className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
              System Architecture (Section 3.3)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-1">
              Three-Layer Web Application Architecture
            </h3>
            <p className="text-xs text-slate-500">
              The proposed seminar registration system decouples presentation, business logic, and persistent storage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {/* Presentation Layer */}
            <div className="bg-blue-50/70 border border-blue-200 rounded-3xl p-6 relative">
              <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center font-bold mb-3 shadow-sm">
                1
              </div>
              <h4 className="text-base font-extrabold text-blue-950 mb-1">Presentation Layer</h4>
              <p className="text-xs text-blue-800 font-semibold mb-3">Web Browser / User Interface</p>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-1.5">• Responsive participant seminar discovery portal</li>
                <li className="flex items-start gap-1.5">• Student & external registration modal forms</li>
                <li className="flex items-start gap-1.5">• Printable E-Pass with SVG QR code token</li>
                <li className="flex items-start gap-1.5">• Organizer seminar creation & roster console</li>
                <li className="flex items-start gap-1.5">• Admin KPI dashboard & audit report generators</li>
              </ul>
            </div>

            {/* Application Layer */}
            <div className="bg-indigo-50/70 border border-indigo-200 rounded-3xl p-6 relative">
              <div className="w-10 h-10 rounded-xl bg-indigo-700 text-white flex items-center justify-center font-bold mb-3 shadow-sm">
                2
              </div>
              <h4 className="text-base font-extrabold text-indigo-950 mb-1">Application Layer</h4>
              <p className="text-xs text-indigo-800 font-semibold mb-3">Business Logic & Validation</p>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-1.5">• Role-Based Access Control (RBAC) authorization</li>
                <li className="flex items-start gap-1.5">• Live capacity & seat limit validation checks</li>
                <li className="flex items-start gap-1.5">• Duplicate registration prevention engine (TC07)</li>
                <li className="flex items-start gap-1.5">• Indian mobile number (+91) format validator</li>
                <li className="flex items-start gap-1.5">• Cancellation & automatic seat release logic (TC10)</li>
              </ul>
            </div>

            {/* Database Layer */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 relative">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold mb-3 shadow-sm">
                3
              </div>
              <h4 className="text-base font-extrabold text-slate-950 mb-1">Database Layer</h4>
              <p className="text-xs text-slate-600 font-semibold mb-3">Persistent Data Storage</p>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-1.5">• USER Table (Participant, Organizer, Admin profiles)</li>
                <li className="flex items-start gap-1.5">• SEMINAR Table (Schedules, capacity, speakers)</li>
                <li className="flex items-start gap-1.5">• REGISTRATION Table (Unique IDs like SR2026001)</li>
                <li className="flex items-start gap-1.5">• ORGANIZER Table (Faculty & department mapping)</li>
                <li className="flex items-start gap-1.5">• FEEDBACK Table (Ratings & comments post-event)</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: DATABASE SCHEMA (Section 3.4) */}
      {activeSection === 'schema' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200">
              Database Design (Section 3.4)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-1">
              Relational Database Entities & Foreign Key Relationships
            </h3>
            <p className="text-xs text-slate-500">
              Exact schema mapping from the project documentation connecting users, seminars, and registrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {/* USER Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50">
              <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
                <span className="font-mono font-bold text-xs">TABLE: USER</span>
                <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded">Core Entity</span>
              </div>
              <div className="p-4 space-y-1.5 text-xs font-mono">
                <p className="text-blue-700 font-bold">User_ID (Primary Key, VARCHAR)</p>
                <p className="text-slate-700">Name (VARCHAR)</p>
                <p className="text-slate-700">Email (VARCHAR, UNIQUE)</p>
                <p className="text-slate-700">Phone (VARCHAR, +91 format)</p>
                <p className="text-slate-700">Password_Hash (VARCHAR)</p>
                <p className="text-slate-700">Role (Participant | Organizer | Admin)</p>
                <p className="text-slate-700">Account_Status (Active | Suspended)</p>
              </div>
            </div>

            {/* SEMINAR Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50">
              <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
                <span className="font-mono font-bold text-xs">TABLE: SEMINAR</span>
                <span className="text-[10px] bg-blue-800 px-2 py-0.5 rounded">Event Entity</span>
              </div>
              <div className="p-4 space-y-1.5 text-xs font-mono">
                <p className="text-blue-700 font-bold">Seminar_ID (Primary Key, VARCHAR)</p>
                <p className="text-slate-700">Title (VARCHAR)</p>
                <p className="text-slate-700">Description (TEXT)</p>
                <p className="text-slate-700">Speaker, Speaker_Designation (VARCHAR)</p>
                <p className="text-slate-700">Seminar_Date, Start_Time, End_Time (DATE/TIME)</p>
                <p className="text-slate-700">Venue, Seat_Limit, Registration_Deadline</p>
                <p className="text-emerald-700 font-bold">Organizer_ID (Foreign Key -&gt; ORGANIZER)</p>
              </div>
            </div>

            {/* REGISTRATION Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50">
              <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
                <span className="font-mono font-bold text-xs">TABLE: REGISTRATION</span>
                <span className="text-[10px] bg-emerald-800 px-2 py-0.5 rounded">Junction Entity</span>
              </div>
              <div className="p-4 space-y-1.5 text-xs font-mono">
                <p className="text-blue-700 font-bold">Registration_ID (Primary Key, e.g. SR2026001)</p>
                <p className="text-emerald-700 font-bold">User_ID (Foreign Key -&gt; USER)</p>
                <p className="text-emerald-700 font-bold">Seminar_ID (Foreign Key -&gt; SEMINAR)</p>
                <p className="text-slate-700">Registration_Date (TIMESTAMP)</p>
                <p className="text-slate-700">Registration_Status (Registered | Attended | Cancelled)</p>
                <p className="text-slate-500 italic mt-2">Constraint: UNIQUE(User_ID, Seminar_ID)</p>
              </div>
            </div>

            {/* FEEDBACK & ORGANIZER Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50">
              <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
                <span className="font-mono font-bold text-xs">TABLE: FEEDBACK & ORGANIZER</span>
                <span className="text-[10px] bg-purple-800 px-2 py-0.5 rounded">Supporting Entities</span>
              </div>
              <div className="p-4 space-y-1.5 text-xs font-mono">
                <p className="text-blue-700 font-bold">Organizer_ID (Primary Key, FK -&gt; User_ID)</p>
                <p className="text-slate-700">Department, Designation, Office</p>
                <div className="border-t border-slate-200 my-2 pt-2">
                  <p className="text-blue-700 font-bold">Feedback_ID (Primary Key)</p>
                  <p className="text-emerald-700 font-bold">User_ID (FK), Seminar_ID (FK)</p>
                  <p className="text-slate-700">Rating (INT 1-5), Comments (TEXT)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: USE CASES (Section 3.1) */}
      {activeSection === 'usecases' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <span className="text-[11px] font-mono font-bold text-amber-700 uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
              Use Case Model (Section 3.1)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-1">
              Stakeholder Actors & System Functions
            </h3>
            <p className="text-xs text-slate-500">
              Functional capabilities mapped across the 4 primary stakeholders identified in requirements gathering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm mb-2">Participant</h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• Register & Login</li>
                <li>• View & Search Seminars</li>
                <li>• Check Available Seats</li>
                <li>• Register for Seminar</li>
                <li>• Cancel Registration</li>
                <li>• View Pass & Status</li>
              </ul>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold mb-3">
                <Workflow className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm mb-2">Organizer</h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• Login & Dashboard</li>
                <li>• Create New Seminar</li>
                <li>• Update Seminar Details</li>
                <li>• Close Registrations</li>
                <li>• View Participant List</li>
                <li>• Export CSV Reports</li>
              </ul>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold mb-3">
                <Server className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm mb-2">Faculty / HOD</h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• Login</li>
                <li>• View Seminar Schedules</li>
                <li>• Monitor Capacity & Turnout</li>
                <li>• Review Department Reports</li>
                <li>• Supervise Coordinators</li>
              </ul>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-sm mb-2">Administrator</h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• Login & Governance</li>
                <li>• Manage User Accounts</li>
                <li>• Manage Roles & Permissions</li>
                <li>• Manage Seminar Records</li>
                <li>• Monitor System Health</li>
                <li>• Audit Trail & Backups</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
