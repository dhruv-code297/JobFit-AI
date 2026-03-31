import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { Button, Card, Skeleton } from '../components/UI';
import api from '../services/api';
import { useToast } from '../hooks/useCustom';

export default function HistoryPage() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const loadHistory = async () => {
    try {
      setLoading(true);
      const response = await api.getUserResumes();
      setResumes(response.data || []);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.deleteResume(id);
      showToast('Resume deleted', 'success');
      setResumes((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  if (loading) {
    return (
      <div className="grid gap-4">
        <Skeleton height="h-24" />
        <Skeleton height="h-24" />
        <Skeleton height="h-24" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {resumes.length === 0 && (
        <Card>
          <p className="text-slate-300">No resumes yet. Upload your first resume to get started.</p>
        </Card>
      )}

      {resumes.map((resume, index) => (
        <motion.div key={resume._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
          <Card className="flex flex-wrap items-center justify-between gap-4 hover:border-cyan-400/40">
            <div>
              <p className="font-medium">{resume.fileName}</p>
              <p className="text-sm text-slate-400">
                Status: {resume.status} • Uploaded {new Date(resume.uploadedAt).toLocaleString()}
              </p>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => navigate(`/dashboard/${resume._id}`)}>
                Open Analysis
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleDelete(resume._id)} className="gap-1">
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
