import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/UI';
import { FileUploader, UploadProgress } from '../components/FileUploader';
import { useApp } from '../context/AppContext';
import { useToast, useLoading } from '../hooks/useCustom';
import api from '../services/api';

export default function UploadPage() {
  const navigate = useNavigate();
  const { setCurrentResume } = useApp();
  const { showToast } = useToast();
  const { isLoading, startLoading, stopLoading } = useLoading();
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      showToast('Please select a file', 'error');
      return;
    }

    startLoading();
    setUploadProgress(0);

    try {
      // Upload file
      const uploadResponse = await api.uploadResume(selectedFile);

      if (!uploadResponse.success) {
        throw new Error(uploadResponse.error);
      }

      showToast('Resume uploaded successfully!', 'success');
      setUploadProgress(100);

      const resumeId = uploadResponse.resumeId;
      setCurrentResume({
        id: resumeId,
        fileName: uploadResponse.fileName,
      });

      // Analyze
      showToast('Analyzing your resume...', 'info');
      const analysisResponse = await api.analyzeResume(resumeId);

      if (!analysisResponse.success) {
        throw new Error(analysisResponse.error);
      }

      showToast('Analysis complete!', 'success');

      // Redirect to dashboard
      setTimeout(() => {
        navigate(`/dashboard/${resumeId}`);
      }, 500);
    } catch (error) {
      console.error('Error:', error);
      showToast(`Error: ${error.message}`, 'error');
    } finally {
      stopLoading();
    }
  };

  return (
    <div className="max-w-3xl px-2 py-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gradient mb-4">
            Upload Your Resume
          </h1>
          <p className="text-lg text-slate-400">
            Let AI analyze your resume and provide actionable insights
          </p>
        </motion.div>

        <Card className="space-y-8">
          <div>
            <label className="block text-sm font-semibold text-slate-100 mb-4">
              Resume File
            </label>
            <FileUploader onFileSelect={handleFileSelect} loading={isLoading} />
          </div>

          {selectedFile && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button
                variant="primary"
                size="lg"
                onClick={handleAnalyze}
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? 'Analyzing...' : 'Analyze Resume'}
              </Button>
            </motion.div>
          )}

          {uploadProgress > 0 && uploadProgress < 100 && (
            <UploadProgress
              progress={uploadProgress}
              fileName={selectedFile?.name}
            />
          )}
        </Card>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 glass p-6 rounded-2xl"
        >
          <h3 className="font-semibold text-slate-100 mb-4">What you get:</h3>
          <ul className="space-y-2 text-slate-400">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              ATS Score: See how well your resume ranks
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              Skill Analysis: Technical and soft skills extracted
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              AI Feedback: Strengths and areas to improve
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              Job Matches: Matching positions based on your skills
            </li>
          </ul>
        </motion.div>
    </div>
  );
}
