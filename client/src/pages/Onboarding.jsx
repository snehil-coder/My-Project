// src/pages/Onboarding.jsx
import React, { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    opportunityType: "internship",
    field: "tech",
    subField: "",
    year: "",
    cgpa: "",
    skills: [],
    careerGoal: "",
    workStyle: "Remote",
    location: "",
    profileCompletion: 0
  });

  const fields = {
    "tech": ["Full-Stack", "Frontend", "Backend", "AI/ML", "DevOps"],
    "design": ["UI/UX", "Graphic Design", "Product Design", "Motion"],
    "business": ["Marketing", "Finance", "Product Management", "Sales"],
    "research": ["Data Science", "Bio-Tech", "Quantum", "Social Science"]
  };

  useEffect(() => {
    let filled = 0;
    const fieldsToTrack = ['field', 'subField', 'year', 'cgpa', 'careerGoal'];
    fieldsToTrack.forEach(f => {
      if (form[f]) filled++;
    });
    if (form.skills.length > 0) filled++;

    setForm(prev => ({ ...prev, profileCompletion: Math.round((filled / (fieldsToTrack.length + 1)) * 100) }));
  }, [form.field, form.subField, form.year, form.cgpa, form.careerGoal, form.skills]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSkillsAdd = (skill) => {
    if (skill && !form.skills.includes(skill)) {
      setForm({ ...form, skills: [...form.skills, skill] });
    }
  };

  const handleSkillsRemove = (skill) => {
    setForm({ ...form, skills: form.skills.filter((s) => s !== skill) });
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    login({ ...user, onboarding: form });
    navigate("/dashboard");
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Progress Sidebar */}
        <div className="w-full md:w-64 space-y-8">
          <div className="glass-card p-6 rounded-2xl border border-white/5">
            <div className="text-accent font-bold text-[10px] uppercase tracking-widest mb-4">Setup Progress</div>
            <div className="relative h-2 w-full bg-white/5 rounded-full overflow-hidden mb-2">
              <div className="absolute top-0 left-0 h-full bg-accent transition-all duration-1000" style={{ width: `${form.profileCompletion}%` }} />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-white/40 font-bold uppercase">Profile Integrity</span>
              <span className="text-xs font-bold text-accent">{form.profileCompletion}%</span>
            </div>
          </div>

          <div className="space-y-4">
            <StepIndicator num={1} label="Core Interests" active={step === 1} completed={step > 1} />
            <StepIndicator num={2} label="Academic Background" active={step === 2} completed={step > 2} />
            <StepIndicator num={3} label="Skill Matrix" active={step === 3} completed={step > 3} />
          </div>
        </div>

        {/* Main Form Area */}
        <div className="flex-1 glass-card p-10 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

          <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in">
            {step === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-outfit font-extrabold text-white">Let's define your focus</h2>
                  <p className="text-white/40 text-sm font-medium">This helps our matching engine select the right opportunities.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, opportunityType: 'internship' })}
                    className={`p-4 rounded-xl border transition-all text-left ${form.opportunityType === 'internship' ? 'bg-accent/10 border-accent text-white shadow-lg shadow-accent/10' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                  >
                    <span className="text-2xl block mb-2">💼</span>
                    <span className="font-bold block">Internships</span>
                    <span className="text-[10px] opacity-60">Professional work experience</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, opportunityType: 'scholarship' })}
                    className={`p-4 rounded-xl border transition-all text-left ${form.opportunityType === 'scholarship' ? 'bg-accent/10 border-accent text-white shadow-lg shadow-accent/10' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
                  >
                    <span className="text-2xl block mb-2">🎓</span>
                    <span className="font-bold block">Scholarships</span>
                    <span className="text-[10px] opacity-60">Educational funding</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">Primary Discipline</label>
                  <select
                    name="field"
                    value={form.field}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-accent/50 appearance-none"
                  >
                    {Object.keys(fields).map(f => <option key={f} value={f} className="bg-[#1a1a1a] capitalize">{f}</option>)}
                  </select>
                </div>

                <div className="flex justify-end pt-4">
                  <button type="button" onClick={() => setStep(2)} className="btn-premium btn-accent">Continue →</button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-outfit font-extrabold text-white">Academic Details</h2>
                  <p className="text-white/40 text-sm font-medium">Eligibility for major roles is often tied to these metrics.</p>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">Study Year</label>
                    <input name="year" value={form.year} onChange={handleChange} placeholder="e.g. 3rd" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-accent/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">Current CGPA</label>
                    <input name="cgpa" value={form.cgpa} onChange={handleChange} placeholder="e.g. 8.5" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-accent/50" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/60 uppercase tracking-widest pl-1">Career Ambition</label>
                  <textarea
                    name="careerGoal"
                    value={form.careerGoal}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Where do you see yourself in 3 years?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                  />
                </div>

                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(1)} className="text-white/40 font-bold hover:text-white transition-colors uppercase text-xs tracking-widest">← Back</button>
                  <button type="button" onClick={() => setStep(3)} className="btn-premium btn-accent">Continue →</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl font-outfit font-extrabold text-white">Technical Arsenal</h2>
                  <p className="text-white/40 text-sm font-medium">Add at least 3 skills to get high-accuracy matches.</p>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex flex-wrap gap-2 min-h-[50px] p-4 bg-white/5 rounded-2xl border border-white/5">
                    {form.skills.length === 0 && <span className="text-white/10 text-xs italic">No skills added yet...</span>}
                    {form.skills.map(s => (
                      <span key={s} className="px-3 py-1.5 rounded-lg bg-accent/20 border border-accent/30 text-accent text-xs font-bold flex items-center gap-2 group hover:bg-accent/30 transition-all cursor-pointer" onClick={() => handleSkillsRemove(s)}>
                        {s} <span className="text-accent/50">×</span>
                      </span>
                    ))}
                  </div>

                  <input
                    type="text"
                    placeholder="Type a skill and press Enter"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSkillsAdd(e.target.value);
                        e.target.value = "";
                      }
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-accent/50 shadow-xl"
                  />
                </div>

                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(2)} className="text-white/40 font-bold hover:text-white transition-colors uppercase text-xs tracking-widest">← Back</button>
                  <button type="submit" className="btn-premium btn-accent shadow-[0_0_30px_rgba(0,201,167,0.3)]">Complete Profile 🚀</button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ num, label, active, completed }) {
  return (
    <div className={`flex items-center gap-4 transition-all duration-500 ${active ? 'translate-x-2' : ''}`}>
      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-all duration-500 ${active ? 'bg-accent border-accent text-white shadow-lg shadow-accent/30' : completed ? 'bg-green-500/20 border-green-500 text-green-500' : 'bg-white/5 border-white/10 text-white/20'}`}>
        {completed ? '✓' : num}
      </div>
      <span className={`text-[10px] uppercase font-bold tracking-widest transition-all duration-500 ${active ? 'text-white' : completed ? 'text-green-500/60' : 'text-white/20'}`}>
        {label}
      </span>
    </div>
  )
}