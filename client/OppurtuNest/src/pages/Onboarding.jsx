// src/pages/Onboarding.jsx
import React, { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";

export default function Onboarding() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    opportunityType: "Both",
    field: "",
    subField: "",
    year: "",
    cgpa: "",
    skills: [],
    careerGoal: "",
    workStyle: "Remote",
    location: "Near Me",
    studyLevel: "UG",
    studyDestinations: []
  });

  const [profileCompletion, setProfileCompletion] = useState(0);

  // Dynamic sub-field options (example)
  const fields = {
    "Computer Science": ["AI", "Web Dev", "Data Science"],
    "Business": ["Marketing", "Finance", "Management"],
    "Design": ["UI/UX", "Graphic Design", "Product Design"]
  };

  // Profile completion logic
  useEffect(() => {
    let filled = 0;
    Object.values(form).forEach((v) => {
      if (Array.isArray(v)) {
        if (v.length) filled += 1;
      } else if (v) filled += 1;
    });
    setProfileCompletion(Math.round((filled / Object.keys(form).length) * 100));
  }, [form]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSkillsAdd = (skill) => {
    if (!form.skills.includes(skill)) setForm({ ...form, skills: [...form.skills, skill] });
  };

  const handleSkillsRemove = (skill) => {
    setForm({ ...form, skills: form.skills.filter((s) => s !== skill) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here, you can save profile to backend
    login({ ...user, profile: form }); // update user context
    navigate("/dashboard");
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-6 text-[#1E2A78]">Complete Your Profile</h1>

      {/* Profile Completion */}
      <div className="mb-6">
        <div className="w-full bg-gray-200 h-4 rounded-full">
          <div
            className="bg-[#00C9A7] h-4 rounded-full transition-all"
            style={{ width: `${profileCompletion}%` }}
          ></div>
        </div>
        <p className="text-sm mt-1">{profileCompletion}% complete</p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Opportunity Type */}
        <div>
          <label>Opportunity Type</label>
          <select
            name="opportunityType"
            value={form.opportunityType}
            onChange={handleChange}
          >
            <option value="Internship">Internship</option>
            <option value="Scholarship">Scholarship</option>
            <option value="Both">Both</option>
          </select>
        </div>

        {/* Field & Sub-field */}
        <div>
          <label>Academic Field</label>
          <select name="field" value={form.field} onChange={handleChange}>
            <option value="">Select Field</option>
            {Object.keys(fields).map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
          {form.field && (
            <select name="subField" value={form.subField} onChange={handleChange}>
              <option value="">Select Sub-Field</option>
              {fields[form.field].map((sub) => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          )}
        </div>

        {/* Year & CGPA */}
        <div className="flex space-x-4">
          <input
            type="text"
            name="year"
            placeholder="Year (e.g., 2)"
            value={form.year}
            onChange={handleChange}
          />
          <input
            type="text"
            name="cgpa"
            placeholder="CGPA"
            value={form.cgpa}
            onChange={handleChange}
          />
        </div>

        {/* Skills */}
        <div>
          <label>Skills</label>
          <div className="flex flex-wrap gap-2">
            {form.skills.map((skill) => (
              <span
                key={skill}
                className="tag"
                onClick={() => handleSkillsRemove(skill)}
              >
                {skill} ×
              </span>
            ))}
            <input
              type="text"
              placeholder="Add skill and press Enter"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSkillsAdd(e.target.value);
                  e.target.value = "";
                }
              }}
            />
          </div>
        </div>

        {/* Career Goal */}
        <div>
          <label>Career Goal</label>
          <input
            type="text"
            name="careerGoal"
            placeholder="e.g., Become a Data Scientist"
            value={form.careerGoal}
            onChange={handleChange}
          />
        </div>

        {/* Location Preferences */}
        <div className="flex space-x-4">
          <select name="workStyle" value={form.workStyle} onChange={handleChange}>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
          <select name="location" value={form.location} onChange={handleChange}>
            <option value="Near Me">Near Me</option>
            <option value="India">India</option>
            <option value="Global">Global</option>
          </select>
        </div>

        {/* Study Level & Destinations */}
        {form.opportunityType !== "Internship" && (
          <div className="flex space-x-4">
            <select name="studyLevel" value={form.studyLevel} onChange={handleChange}>
              <option value="UG">UG</option>
              <option value="Masters">Masters</option>
              <option value="PhD">PhD</option>
            </select>
            <input
              type="text"
              name="studyDestinations"
              placeholder="Preferred countries (comma-separated)"
              value={form.studyDestinations}
              onChange={(e) => setForm({ ...form, studyDestinations: e.target.value.split(",") })}
            />
          </div>
        )}

        <button type="submit" className="primary mt-4">Save & Continue</button>
      </form>
    </div>
  );
}