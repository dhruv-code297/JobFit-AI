import mongoose from 'mongoose';

const ResumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    
    // Extracted data
    rawText: {
      type: String,
    },
    
    // AI Analysis Results
    analysis: {
      skills: [String],
      technical_skills: [String],
      soft_skills: [String],
      strengths: [String],
      weaknesses: [String],
      missing_skills: [String],
      ats_score: Number,
      ats_breakdown: {
        sections: Number,
        contact: Number,
        bullets: Number,
        quantifiedImpact: Number,
        actionVerbs: Number,
        keywordCoverage: Number,
        length: Number,
        matchedKeywords: Number,
        totalKeywords: Number,
        wordCount: Number,
      },
      summary: String,
    },
    
    // Resume Improvement
    improved_resume: {
      type: String,
    },
    
    // Job Matches
    job_matches: [
      {
        job_id: String,
        job_title: String,
        role: String,
        company: String,
        description: String,
        match_percentage: Number,
        matched_skills: [String],
        missing_skills: [String],
        required_skills: [String],
      },
    ],
    
    // Metadata
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
    analyzedAt: Date,
    
    // Status
    status: {
      type: String,
      enum: ['uploaded', 'analyzing', 'analyzed', 'error'],
      default: 'uploaded',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Resume', ResumeSchema);
