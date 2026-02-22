export const calculateMatchScore = (user, opp) => {
  let score = 0;

  const weights = {
    field: 0.35,
    skills: 0.25,
    year: 0.15,
    location: 0.15,
    deadline: 0.10
  };

  const onboarding = user?.onboarding || {};
  const userSkills = onboarding.skills || [];
  const oppSkills = opp?.skillsRequired || [];

  if (onboarding.field && opp?.field && onboarding.field === opp.field) {
    score += 100 * weights.field;
  }

  if (userSkills.length > 0 && oppSkills.length > 0) {
    const matchedSkills = userSkills.filter(s => oppSkills.includes(s)).length;
    score += (matchedSkills / oppSkills.length) * 100 * weights.skills;
  }

  if (onboarding.year && opp?.eligibilityYear && onboarding.year === opp.eligibilityYear) {
    score += 100 * weights.year;
  }

  if (onboarding.locationPrefs?.region && opp?.location && onboarding.locationPrefs.region === opp.location) {
    score += 100 * weights.location;
  }

  if (opp?.deadline) {
    const daysLeft = (new Date(opp.deadline) - new Date()) / (1000 * 3600 * 24);
    if (daysLeft > 20) score += 100 * weights.deadline;
  }

  return Math.round(score);
};