// src/utils/calculateMatch.js

export function calculateMatch(opportunity, student) {
  // Weights
  const weights = {
    field: 0.35,
    skills: 0.25,
    year: 0.15,
    location: 0.15,
    deadline: 0.10
  };

  let score = 0;

  // Field match
  if (opportunity.field === student.field) score += weights.field * 100;

  // Skills match
  const matchedSkills = opportunity.skills.filter(skill =>
    student.skills.includes(skill)
  );
  const skillScore =
    opportunity.skills.length > 0
      ? (matchedSkills.length / opportunity.skills.length) * 100
      : 0;
  score += weights.skills * skillScore;

  // Year eligibility
  if (opportunity.year === student.year) score += weights.year * 100;

  // Location match
  if (
    opportunity.location === student.location ||
    opportunity.location === "Global"
  )
    score += weights.location * 100;

  // Deadline urgency
  const daysLeft = (new Date(opportunity.deadline) - new Date()) / (1000 * 60 * 60 * 24);
  if (daysLeft >= 7) score += weights.deadline * 100;
  else if (daysLeft >= 0) score += weights.deadline * 50;
  else score += 0; // expired

  return Math.round(score);
}