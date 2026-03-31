import { motion } from 'framer-motion';
import { Skeleton } from './UI';

export const ProgressCircle = ({ score, size = 'md' }) => {
  const radius = size === 'sm' ? 35 : size === 'lg' ? 70 : 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score < 50) return '#ef4444';
    if (score < 75) return '#eab308';
    return '#22c55e';
  };

  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-40 h-40',
  };

  const textSize = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-5xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex items-center justify-center relative ${sizeClasses[size]}`}
    >
      <svg width={radius * 2 + 20} height={radius * 2 + 20}>
        <g transform={`translate(${radius + 10}, ${radius + 10})`}>
          <circle
            r={radius}
            fill="none"
            stroke="rgba(100, 116, 139, 0.2)"
            strokeWidth="4"
          />
          <motion.circle
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </g>
      </svg>
      <div className="absolute flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className={`${textSize[size]} font-bold text-gradient`}
        >
          {Math.round(score)}
        </motion.div>
        <div className="text-xs text-slate-400 mt-1">ATS Score</div>
      </div>
    </motion.div>
  );
};

export const SkillBadge = ({ skill, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -2 }}
    className="glass px-4 py-2 rounded-full flex items-center gap-2 text-sm text-slate-100 border border-blue-500/30"
  >
    {Icon && <Icon className="w-4 h-4 text-blue-400" />}
    {skill}
  </motion.div>
);

export const FeedbackCard = ({ icon: Icon, title, items, color = 'blue' }) => {
  const colors = {
    blue: 'border-blue-500/30 bg-blue-900/10',
    green: 'border-green-500/30 bg-green-900/10',
    red: 'border-red-500/30 bg-red-900/10',
  };

  const iconColors = {
    blue: 'text-blue-400',
    green: 'text-green-400',
    red: 'text-red-400',
  };

  const bulletColors = {
    blue: 'bg-blue-400',
    green: 'bg-green-400',
    red: 'bg-red-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass p-6 rounded-2xl border ${colors[color]}`}
    >
      <div className="flex items-center gap-3 mb-4">
        {Icon && <Icon className={`w-6 h-6 ${iconColors[color]}`} />}
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-2 text-slate-300"
          >
            <span className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${bulletColors[color]}`}></span>
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export const JobMatchCard = ({ job, match, animate = true }) => {
  const Container = animate ? motion.div : 'div';
  const props = animate
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        whileHover: { y: -5 },
      }
    : {};

  return (
    <Container
      {...props}
      className="glass p-6 rounded-2xl border border-slate-700/30 group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-100 group-hover:text-blue-400 transition-colors">
            {job.job_title}
          </h3>
          <p className="text-sm text-slate-400">{job.company}</p>
        </div>
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600"
        >
          <span className="text-lg font-bold text-white">{Math.round(match)}%</span>
        </motion.div>
      </div>

      <div className="mb-4">
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${match}%` }}
            transition={{ duration: 0.8 }}
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
          />
        </div>
      </div>

      {job.missing_skills && job.missing_skills.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-400 mb-2">Missing Skills</p>
          <div className="flex flex-wrap gap-2">
            {job.missing_skills.slice(0, 3).map((skill, i) => (
              <span key={i} className="text-xs bg-red-900/20 text-red-300 px-2 py-1 rounded border border-red-700/30">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </Container>
  );
};

export const LoadingSkeleton = () => (
  <div className="space-y-4">
    <Skeleton width="w-full" height="h-32" />
    <Skeleton width="w-3/4" height="h-4" />
    <Skeleton width="w-1/2" height="h-4" />
  </div>
);
