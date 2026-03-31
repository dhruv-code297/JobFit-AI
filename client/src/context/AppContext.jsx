import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentResume, setCurrentResume] = useState(null);

  const [analysis, setAnalysis] = useState(null);
  const [improved, setImproved] = useState(null);
  const [jobMatches, setJobMatches] = useState([]);

  return (
    <AppContext.Provider
      value={{
        currentResume,
        setCurrentResume,
        analysis,
        setAnalysis,
        improved,
        setImproved,
        jobMatches,
        setJobMatches,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
