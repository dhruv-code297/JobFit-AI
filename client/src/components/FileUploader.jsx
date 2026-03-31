import { motion } from 'framer-motion';
import { Upload, File, X } from 'lucide-react';
import { useState } from 'react';

export const FileUploader = ({ onFileSelect, loading = false }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleChange = (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file) => {
    // Validate PDF
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    setSelectedFile(file);
    onFileSelect(file);
  };

  const clearFile = () => {
    setSelectedFile(null);
  };

  return (
    <div className="w-full">
      {selectedFile ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-900/20 rounded-lg">
                <File className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-100">{selectedFile.name}</p>
                <p className="text-sm text-slate-400">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearFile}
              className="p-2 hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-red-400" />
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          animate={{
            borderColor: isDragActive
              ? 'rgb(59, 130, 246)'
              : 'rgb(71, 85, 105)',
          }}
          className="relative glass p-12 rounded-2xl border-2 border-dashed border-slate-600 transition-all cursor-pointer hover:border-blue-500 hover:bg-blue-900/5"
        >
          <input
            type="file"
            accept=".pdf"
            onChange={handleChange}
            disabled={loading}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />

          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ y: isDragActive ? -10 : 0 }}
              className="p-4 bg-blue-900/20 rounded-xl"
            >
              <Upload className="w-8 h-8 text-blue-400" />
            </motion.div>

            <div className="text-center">
              <h3 className="text-lg font-semibold text-slate-100">
                {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume'}
              </h3>
              <p className="text-sm text-slate-400 mt-2">
                or click to select from your computer
              </p>
              <p className="text-xs text-slate-500 mt-2">
                PDF files only, max 5MB
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export const UploadProgress = ({ progress, fileName }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6 rounded-2xl"
    >
      <p className="text-sm font-semibold text-slate-100 mb-3">{fileName}</p>
      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>
      <p className="text-xs text-slate-400 mt-3">{progress}% uploaded</p>
    </motion.div>
  );
};
