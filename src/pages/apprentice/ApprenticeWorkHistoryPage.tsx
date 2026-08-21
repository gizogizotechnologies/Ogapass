import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ChevronRight, 
  MapPin, 
  Calendar, 
  User, 
  Star, 
  X,
  FileText,
  ShieldCheck,
  Award
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WorkRecord } from '../../types';
import { BottomNav } from '../../components/common/BottomNav';

export const ApprenticeWorkHistoryPage: React.FC = () => {
  const { workRecords, confirmWorkRecord, disputeWorkRecord, showToast } = useApp();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState<'all' | 'pending' | 'confirmed' | 'disputed'>('all');
  const [selectedRecord, setSelectedRecord] = useState<WorkRecord | null>(null);
  const [disputeModalOpen, setDisputeModalOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState('Did not participate in this specific task');
  const [disputeDetails, setDisputeDetails] = useState('');

  const filteredRecords = workRecords.filter(r => {
    if (activeFilter === 'pending') return r.status === 'pending_confirmation';
    if (activeFilter === 'confirmed') return r.status === 'confirmed';
    if (activeFilter === 'disputed') return r.status === 'disputed';
    return true;
  });

  const handleConfirm = (id: string) => {
    confirmWorkRecord(id);
    setSelectedRecord(null);
  };

  const handleDisputeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord) return;
    disputeWorkRecord(selectedRecord.id, disputeReason, disputeDetails);
    setDisputeModalOpen(false);
    setSelectedRecord(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto relative pb-24 shadow-2xl">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-6 pb-3 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-black text-slate-900 leading-tight">
              Work & Confirmations
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Review practical work logged by your master.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'All Records' },
            { id: 'pending', label: 'Pending Review' },
            { id: 'confirmed', label: 'Verified' },
            { id: 'disputed', label: 'Disputed' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition ${
                activeFilter === f.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main List */}
      <main className="p-4 space-y-3 flex-1">
        {filteredRecords.length === 0 ? (
          <div className="text-center py-16 text-slate-400 bg-white rounded-3xl border border-slate-200 p-6">
            <FileText className="w-12 h-12 mx-auto mb-2 opacity-40 text-blue-600" />
            <p className="text-sm font-bold text-slate-700">No records found</p>
            <p className="text-xs text-slate-400 mt-1">
              {activeFilter === 'pending'
                ? 'All submitted work records have been confirmed.'
                : 'Work records submitted by your master will appear here.'}
            </p>
          </div>
        ) : (
          filteredRecords.map((r) => (
            <div
              key={r.id}
              onClick={() => setSelectedRecord(r)}
              className={`bg-white border rounded-3xl p-4 shadow-sm hover:shadow-md transition cursor-pointer space-y-3 ${
                r.status === 'pending_confirmation' 
                  ? 'border-amber-300 ring-2 ring-amber-100 bg-amber-50/20' 
                  : r.status === 'disputed'
                  ? 'border-rose-200 bg-rose-50/20'
                  : 'border-slate-200/80'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <img
                    src={r.photos[0]}
                    alt={r.taskTitle}
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shrink-0"
                  />

                  <div>
                    <h3 className="text-sm font-black text-slate-900 leading-tight">
                      {r.taskTitle}
                    </h3>
                    <p className="text-xs text-blue-600 font-bold mt-0.5">
                      🔧 {r.trade}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      📅 {r.dateCompleted}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      👤 Recorded by: <span className="font-semibold text-slate-700">{r.masterName}</span>
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="shrink-0">
                  {r.status === 'confirmed' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verified
                    </span>
                  )}
                  {r.status === 'pending_confirmation' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 animate-pulse">
                      <Clock className="w-3 h-3 text-amber-600" />
                      Action Needed
                    </span>
                  )}
                  {r.status === 'disputed' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      <AlertTriangle className="w-3 h-3 text-rose-600" />
                      Disputed
                    </span>
                  )}
                </div>
              </div>

              {/* Assessment snippet if confirmed */}
              {r.assessment && (
                <div className="p-2.5 bg-slate-50 rounded-2xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span className="font-bold text-slate-800">{r.assessment.overallRating} / 5</span>
                    <span className="text-slate-400 text-[10px]">({r.assessment.ratingLabel})</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 truncate max-w-[180px]">
                    "{r.assessment.feedback}"
                  </span>
                </div>
              )}

              {/* Dispute snippet if disputed */}
              {r.dispute && (
                <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-2xl text-xs text-rose-800 space-y-0.5">
                  <p className="font-bold">Dispute Status: {r.dispute.status}</p>
                  <p className="text-[11px] text-rose-700">Reason: {r.dispute.reason}</p>
                </div>
              )}
            </div>
          ))
        )}
      </main>

      {/* DETAILED WORK CONFIRMATION MODAL (Step 5 & 6) */}
      {selectedRecord && !disputeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                  Work Record Detail
                </span>
                <h3 className="text-base font-black text-slate-900">{selectedRecord.taskTitle}</h3>
              </div>
              <button
                onClick={() => setSelectedRecord(null)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photos */}
            <div className="grid grid-cols-2 gap-2">
              {selectedRecord.photos.map((p, idx) => (
                <img
                  key={idx}
                  src={p}
                  alt="Work Evidence"
                  className="w-full h-28 rounded-2xl object-cover border border-slate-100"
                />
              ))}
            </div>

            {/* Details Table */}
            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Trade:</span>
                <span className="font-bold text-slate-900">{selectedRecord.trade}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date:</span>
                <span className="font-bold text-slate-900">{selectedRecord.dateCompleted}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-bold text-slate-900">{selectedRecord.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Role in Task:</span>
                <span className="font-bold text-blue-600">{selectedRecord.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Recorded By:</span>
                <span className="font-bold text-slate-900">{selectedRecord.masterName}</span>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-500 block mb-0.5">Description:</span>
                <p className="text-slate-700 font-medium leading-relaxed">{selectedRecord.description}</p>
              </div>
            </div>

            {/* Master Competency Assessment breakdown if available */}
            {selectedRecord.assessment && (
              <div className="p-3.5 bg-blue-50/70 border border-blue-100 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-blue-200/60 pb-1.5">
                  <span className="font-black text-blue-900">Master Assessment</span>
                  <div className="flex items-center gap-1 font-bold text-blue-800">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{selectedRecord.assessment.overallRating} / 5</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-700">
                  <div>Technical Skill: <span className="font-bold text-blue-700">{selectedRecord.assessment.technicalSkill}★</span></div>
                  <div>Understanding: <span className="font-bold text-blue-700">{selectedRecord.assessment.understanding}★</span></div>
                  <div>Quality of Work: <span className="font-bold text-blue-700">{selectedRecord.assessment.qualityOfWork}★</span></div>
                  <div>Safety Practices: <span className="font-bold text-blue-700">{selectedRecord.assessment.safetyPractices}★</span></div>
                </div>

                <p className="text-[11px] text-slate-600 pt-1 italic">
                  "{selectedRecord.assessment.feedback}"
                </p>
              </div>
            )}

            {/* Action Prompt for Pending Record */}
            {selectedRecord.status === 'pending_confirmation' ? (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-900 text-center">
                  Did you participate in this practical work?
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleConfirm(selectedRecord.id)}
                    className="py-3 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition active:scale-[0.99]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Yes, I participated</span>
                  </button>

                  <button
                    onClick={() => setDisputeModalOpen(true)}
                    className="py-3 px-3 bg-white hover:bg-rose-50 border border-rose-300 text-rose-700 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-[0.99]"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>No, I didn't</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-2 text-center">
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DISPUTE FORM MODAL */}
      {disputeModalOpen && selectedRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2 text-rose-600">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-base font-black text-slate-900">Dispute Record</h3>
              </div>
              <button
                onClick={() => setDisputeModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Please specify why this work record should not be added to your verified Skill Passport:
            </p>

            <form onSubmit={handleDisputeSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Reason</label>
                <select
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-xs font-semibold text-slate-900"
                >
                  <option value="Did not participate in this specific task">Did not participate</option>
                  <option value="Wrong task details or trade">Wrong task details</option>
                  <option value="Incorrect date or location">Incorrect date or location</option>
                  <option value="Incorrect role assigned">Incorrect role assigned</option>
                  <option value="Evidence / photos do not match">Evidence / photos do not match</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Additional Details</label>
                <textarea
                  value={disputeDetails}
                  onChange={(e) => setDisputeDetails(e.target.value)}
                  placeholder="Explain what happened..."
                  rows={3}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDisputeModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-2xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-2xl shadow-sm"
                >
                  Submit Dispute
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};
