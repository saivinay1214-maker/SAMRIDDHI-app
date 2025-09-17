const Job = require('../models/Job');

// Simple job matching algorithm based on skills and preferences
const getRecommendedJobs = async (user) => {
  try {
    const userSkills = user.skills || [];
    const userPreferences = user.preferences || {};

    // Build match criteria
    const matchCriteria = {
      status: 'active',
      $or: []
    };

    // Match by skills
    if (userSkills.length > 0) {
      matchCriteria.$or.push({
        skillsRequired: { $in: userSkills }
      });
    }

    // Match by job type preferences
    if (userPreferences.jobTypes && userPreferences.jobTypes.length > 0) {
      matchCriteria.$or.push({
        type: { $in: userPreferences.jobTypes }
      });
    }

    // If no specific criteria, show all active jobs
    if (matchCriteria.$or.length === 0) {
      delete matchCriteria.$or;
    }

    // Get jobs with scoring
    const jobs = await Job.find(matchCriteria)
      .populate('postedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(20);

    // Calculate match scores
    const scoredJobs = jobs.map(job => {
      let score = 0;
      
      // Skill match score (0-50 points)
      const matchingSkills = job.skillsRequired.filter(skill => 
        userSkills.includes(skill)
      );
      score += (matchingSkills.length / job.skillsRequired.length) * 50;

      // Job type preference score (0-20 points)
      if (userPreferences.jobTypes && userPreferences.jobTypes.includes(job.type)) {
        score += 20;
      }

      // Recency score (0-15 points)
      const daysSincePosted = (Date.now() - job.createdAt) / (1000 * 60 * 60 * 24);
      score += Math.max(0, 15 - daysSincePosted);

      // Company verification bonus (0-10 points)
      if (job.company.verified) {
        score += 10;
      }

      // Featured job bonus (0-5 points)
      if (job.featured) {
        score += 5;
      }

      return {
        ...job.toObject(),
        matchScore: Math.round(score),
        matchingSkills
      };
    });

    // Sort by match score
    return scoredJobs.sort((a, b) => b.matchScore - a.matchScore);

  } catch (error) {
    console.error('Job matching error:', error);
    throw error;
  }
};

module.exports = {
  getRecommendedJobs
};