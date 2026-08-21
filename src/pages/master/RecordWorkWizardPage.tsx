import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Check, 
  HelpCircle, 
  Wrench, 
  Calendar, 
  MapPin, 
  Info, 
  ArrowRight, 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Star, 
  Send, 
  ShieldCheck, 
  Edit3, 
  User,
  Zap,
  Scissors
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApprenticeRoleInTask } from '../../types';

export const RecordWorkWizardPage: React.FC = () => {
  const { currentMaster, apprentice, submitWorkRecord, showToast } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Step 1: Work Details
  const [selectedTrade, setSelectedTrade] = useState('Plumbing');
  const [taskTitle, setTaskTitle] = useState('Pipe Installation');
  const [dateCompleted, setDateCompleted] = useState('May 18, 2025');
  const [location, setLocation] = useState('Jos North, Plateau State, Nigeria');

  // Step 2: Media & Description
  const [photos, setPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80'
  ]);
  const [description, setDescription] = useState(
    'Complete PVC and PPR piping network installation for a residential flat bathroom. Aliyu measured, cut, and heat-fused PPR fittings under direct master supervision.'
  );

  // Step 3: Apprentice & Role
  const [selectedApprenticeId, setSelectedApprenticeId] = useState(apprentice.id);
  const [apprenticeRole, setApprenticeRole] = useState<ApprenticeRoleInTask>('Supervised');

  // Step 4: Competency Assessment Ratings (1 to 5)
  const [technicalSkill, setTechnicalSkill] = useState(4);
  const [understanding, setUnderstanding] = useState(5);
  const [qualityOfWork, setQualityOfWork] = useState(4);
  const [safetyPractices, setSafetyPractices] = useState(5);
  const [workAttitude, setWorkAttitude] = useState(5);
  const [feedback, setFeedback] = useState(
    'Aliyu did an excellent job installing the pipes. He followed all instructions, worked carefully and maintained a clean workspace. Keep it up!'
  );

  // Calculate overall rating
  const overallRating = Number(
    ((technicalSkill + understanding + qualityOfWork + safetyPractices + workAttitude) / 5).toFixed(1)
  );

  const getRatingLabel = (score: number): 'Poor' | 'Fair' | 'Good' | 'Very Good' | 'Excellent' => {
    if (score >= 4.5) return 'Excellent';
    if (score >= 3.5) return 'Very Good';
    if (score >= 2.5) return 'Good';
    if (score >= 1.5) return 'Fair';
    return 'Poor';
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        if (loadEvt.target?.result) {
          setPhotos(prev => [...prev, loadEvt.target!.result as string]);
          showToast('Evidence photo uploaded successfully!', 'success');
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const overallLabel = getRatingLabel(overallRating);

  const handleNext = () => {
    if (step < 5) {
      setStep((step + 1) as any);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as any);
    } else {
      navigate(-1);
    }
  };

  const handleSubmit = () => {
    submitWorkRecord(
      {
        apprenticeshipId: 'app-rel-1',
        masterId: currentMaster.id,
        masterName: currentMaster.fullName,
        apprenticeId: selectedApprenticeId,
        apprenticeName: apprentice.fullName,
        trade: selectedTrade,
        taskTitle,
        description,
        dateCompleted,
        location,
        role: apprenticeRole,
        photos,
      },
      {
        masterId: currentMaster.id,
        apprenticeId: selectedApprenticeId,
        date: dateCompleted,
        technicalSkill,
        understanding,
        qualityOfWork,
        safetyPractices,
        workAttitude,
        overallRating,
        ratingLabel: overallLabel,
        feedback,
      }
    );

    navigate('/master/dashboard');
  };

  const renderStarSelector = (
    label: string,
    sublabel: string,
    value: number,
    setter: (val: number) => void
  ) => (
    <div className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
      <div>
        <h4 className="text-xs font-bold text-slate-900">{label}</h4>
        <p className="text-[10px] text-slate-400">{sublabel}</p>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="flex text-amber-400">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setter(star)}
              className="p-1 hover:scale-125 transition"
            >
              <Star
                className={`w-4 h-4 ${
                  star <= value ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                }`}
              />
            </button>
          ))}
        </div>
        <span className="text-[11px] font-bold text-emerald-700 min-w-[55px] text-right">
          {getRatingLabel(value)}
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto relative pb-12 shadow-2xl">
      {/* Top Header */}
      <div className="bg-white border-b border-slate-100 px-4 pt-6 pb-3 sticky top-0 z-30">
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            className="p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <h1 className="text-base font-black text-slate-900">
            {step === 1 && 'Record Work'}
            {step === 2 && 'Media & Evidence'}
            {step === 3 && 'Apprentice Confirmation'}
            {step === 4 && 'Competency Assessment'}
            {step === 5 && 'Review & Submit'}
          </h1>

          <button
            onClick={() => showToast('5-step process builds verifiable evidence for Skill Passport', 'info')}
            className="flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline"
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">How it works</span>
          </button>
        </div>

        {/* 5-Step Indicator matching UI */}
        <div className="mt-5 flex items-center justify-between relative px-2">
          {/* Connector Line */}
          <div className="absolute top-3.5 left-5 right-5 h-0.5 bg-slate-200 -z-0" />

          {[
            { num: 1, label: 'Work Details' },
            { num: 2, label: 'Media' },
            { num: 3, label: 'Apprentice' },
            { num: 4, label: 'Assessment' },
            { num: 5, label: 'Review' }
          ].map((s) => (
            <div key={s.num} className="flex flex-col items-center relative z-10">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition ${
                  step === s.num
                    ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                    : step > s.num
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-400 border border-slate-200'
                }`}
              >
                {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
              </div>
              <span
                className={`text-[9px] font-bold mt-1 ${
                  step === s.num ? 'text-blue-600' : step > s.num ? 'text-emerald-700' : 'text-slate-400'
                }`}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <main className="p-4 space-y-4 flex-1">
        {/* STEP 1: Work Details (Master record screen.png) */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <h2 className="text-sm font-black text-slate-900">1. Work Details</h2>
              <p className="text-xs text-slate-500 mt-0.5">Tell us what type of work you completed.</p>
            </div>

            <div className="space-y-3 bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Select Skill / Trade *
                </label>
                <div className="relative">
                  <Wrench className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                  <select
                    value={selectedTrade}
                    onChange={(e) => setSelectedTrade(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                  >
                    <option value="Plumbing">Plumbing</option>
                    <option value="Electrical Work">Electrical Work</option>
                    <option value="Barbering">Barbering</option>
                    <option value="Tailoring">Tailoring</option>
                    <option value="Automobile Mechanics">Automobile Mechanics</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Specific Task *
                </label>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Pipe Installation"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Date Completed *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={dateCompleted}
                    onChange={(e) => setDateCompleted(e.target.value)}
                    placeholder="May 18, 2025"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Location *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Jos North, Plateau State, Nigeria"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Tips Card matching UI */}
            <div className="p-4 bg-blue-50/80 border border-blue-100 rounded-3xl space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-blue-900">
                <Info className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Tips for good records</span>
              </div>
              <ul className="space-y-1 text-slate-600 text-[11px] pl-6 list-disc">
                <li>Record real work you actually did</li>
                <li>Take clear photos or videos of the job</li>
                <li>Give honest and detailed descriptions</li>
                <li>Ensure your apprentice is present or involved</li>
              </ul>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition active:scale-[0.99]"
            >
              <span>Next: Add Photos / Videos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Media Evidence & Description */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <h2 className="text-sm font-black text-slate-900">2. Media & Evidence</h2>
              <p className="text-xs text-slate-500 mt-0.5">Attach photographic proof of the practical work.</p>
            </div>

            {/* Photos Grid */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-800">Attached Evidence ({photos.length})</span>
                <span className="text-[10px] text-slate-400">Photos & Videos</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {photos.map((p, idx) => (
                  <div key={idx} className="relative group rounded-2xl overflow-hidden h-24 border border-slate-200">
                    <img src={p} alt="Evidence" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos(photos.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}

                <label className="h-24 rounded-2xl border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 flex flex-col items-center justify-center text-slate-500 hover:text-blue-600 transition cursor-pointer">
                  <Plus className="w-5 h-5 mb-0.5" />
                  <span className="text-[9px] font-bold">Upload Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Description Area */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-2">
              <label className="block text-xs font-bold text-slate-800">
                Detailed Work Description *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40 leading-relaxed font-medium"
                placeholder="Describe what the apprentice did during this session..."
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleBack}
                className="flex-1 py-3.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-2xl"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="flex-[2] py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md"
              >
                <span>Next: Select Apprentice</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Apprentice Selection (Master Record to apprentice.png) */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in">
            {/* Work Summary Preview Card */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900 uppercase">Work Summary</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Recorded
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={photos[0]}
                  alt="Task thumbnail"
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shrink-0"
                />
                <div>
                  <h3 className="text-sm font-black text-slate-900 leading-tight">{taskTitle}</h3>
                  <p className="text-xs text-blue-600 font-bold mt-0.5">🔧 {selectedTrade}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">📅 {dateCompleted}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">📍 {location.split(',')[0]}</p>
                </div>
              </div>
            </div>

            {/* Select Apprentice to Confirm */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                Select Apprentice to Confirm
              </h3>

              <div
                onClick={() => setSelectedApprenticeId(apprentice.id)}
                className="p-3 rounded-2xl border-2 border-blue-600 bg-blue-50/50 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={apprentice.avatarUrl}
                    alt={apprentice.fullName}
                    className="w-12 h-12 rounded-full object-cover border border-white shadow-sm"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{apprentice.fullName}</h4>
                    <p className="text-[10px] text-slate-500 font-medium">{apprentice.levelName}</p>
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Role in Task Selector */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-800 mb-1.5">
                  Apprentice Role in this Task:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Observed', 'Assisted', 'Supervised', 'Independent'] as ApprenticeRoleInTask[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setApprenticeRole(r)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition text-center ${
                        apprenticeRole === r
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Info Cards matching UI */}
            <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-3xl space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-blue-900">
                <Info className="w-4 h-4 text-blue-600 shrink-0" />
                <span>What the apprentice will do:</span>
              </div>
              <ul className="space-y-1 text-slate-600 text-[11px] pl-6 list-disc">
                <li>Review the work details and media</li>
                <li>Confirm the work was done under their guidance</li>
                <li>Add feedback about what they learned</li>
                <li>Help build their skill passport</li>
              </ul>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleBack}
                className="flex-1 py-3.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-2xl"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="flex-[2] py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md"
              >
                <span>Next: Competency Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Competency Assessment (Compentency asessment screen.png) */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <h2 className="text-sm font-black text-slate-900">Competency Assessment</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Evaluate your apprentice's skill based on this work. This helps build their skill passport.
              </p>
            </div>

            {/* Star Rating Matrix */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-1">
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2">
                Rate Apprentice's Performance
              </h3>

              {renderStarSelector('Technical Skill', 'How well they performed the task', technicalSkill, setTechnicalSkill)}
              {renderStarSelector('Understanding', 'How well they understood the task', understanding, setUnderstanding)}
              {renderStarSelector('Quality of Work', 'How neat and accurate the work is', qualityOfWork, setQualityOfWork)}
              {renderStarSelector('Safety Practices', 'How well they followed safety protocols', safetyPractices, setSafetyPractices)}
              {renderStarSelector('Work Attitude', 'Their focus, discipline and teamwork', workAttitude, setWorkAttitude)}

              {/* Overall Rating Display */}
              <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-200">
                <div>
                  <h4 className="text-xs font-black text-slate-900">Overall Rating</h4>
                  <p className="text-[10px] text-slate-400">Calculated average</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {'★'.repeat(5)}
                  </div>
                  <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {overallRating} ({overallLabel})
                  </span>
                </div>
              </div>
            </div>

            {/* Comments & Feedback */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-800">
                  Comments & Feedback
                </label>
                <span className="text-[10px] text-slate-400">{feedback.length}/500</span>
              </div>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/40 leading-relaxed font-medium"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleBack}
                className="flex-1 py-3.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-2xl"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                className="flex-[2] py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md"
              >
                <span>Next: Review & Submit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Review & Submit (Review and submit Screen.png) */}
        {step === 5 && (
          <div className="space-y-4 animate-in fade-in">
            <div className="text-center">
              <h2 className="text-base font-black text-slate-900">Review & Submit</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Review everything before submitting. Once submitted, it will be dispatched to your apprentice.
              </p>
            </div>

            {/* Work Summary Review Card */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-slate-900 uppercase">Work Summary</span>
                <button
                  onClick={() => setStep(1)}
                  className="text-[11px] font-bold text-blue-600 flex items-center gap-1 hover:underline"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={photos[0]}
                  alt="Work thumbnail"
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shrink-0"
                />
                <div className="space-y-0.5 text-xs">
                  <h3 className="font-black text-slate-900">{taskTitle}</h3>
                  <p className="text-blue-600 font-bold">🔧 {selectedTrade}</p>
                  <p className="text-slate-500 text-[11px]">📅 {dateCompleted}</p>
                  <p className="text-slate-500 text-[11px]">👤 {apprentice.fullName} ({apprenticeRole})</p>
                </div>
              </div>
            </div>

            {/* Assessment Summary Card with Ring */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black text-slate-900 uppercase">Assessment Summary</span>
                <button
                  onClick={() => setStep(4)}
                  className="text-[11px] font-bold text-blue-600 flex items-center gap-1 hover:underline"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>

              <div className="flex items-center gap-4">
                {/* Circular Score Badge */}
                <div className="w-16 h-16 rounded-full border-4 border-emerald-500 flex flex-col items-center justify-center bg-emerald-50/50 shrink-0">
                  <span className="text-sm font-black text-emerald-800">{overallRating}</span>
                  <span className="text-[8px] font-bold text-emerald-600">/ 5.0</span>
                </div>

                <div className="space-y-1 text-[11px] text-slate-600 flex-1">
                  <div className="flex justify-between">
                    <span>Technical Skill:</span>
                    <span className="font-bold text-slate-900">{technicalSkill}★ ({getRatingLabel(technicalSkill)})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quality of Work:</span>
                    <span className="font-bold text-slate-900">{qualityOfWork}★ ({getRatingLabel(qualityOfWork)})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Safety Practices:</span>
                    <span className="font-bold text-slate-900">{safetyPractices}★ ({getRatingLabel(safetyPractices)})</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl text-xs text-slate-700 italic border border-slate-100">
                "{feedback}"
              </div>
            </div>

            {/* "What happens next?" diagram matching UI */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-4 space-y-2">
              <h4 className="text-xs font-black text-slate-900 text-center">What happens next?</h4>
              
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] pt-1">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mb-1">
                    <Send className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-slate-800 leading-tight">1. Work Submitted</span>
                  <span className="text-slate-400 text-[9px] mt-0.5">Dispatched to apprentice</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-slate-800 leading-tight">2. Confirms</span>
                  <span className="text-slate-400 text-[9px] mt-0.5">Apprentice confirms</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center mb-1">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-slate-800 leading-tight">3. In Passport</span>
                  <span className="text-slate-400 text-[9px] mt-0.5">Verified on pass</span>
                </div>
              </div>
            </div>

            {/* Action Buttons matching UI */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition active:scale-[0.99]"
              >
                <Send className="w-4 h-4" />
                <span>Submit Work Record</span>
              </button>

              <button
                onClick={() => {
                  showToast('Draft saved locally', 'info');
                  navigate('/master/dashboard');
                }}
                className="w-full py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold rounded-2xl text-xs"
              >
                Save as Draft
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
