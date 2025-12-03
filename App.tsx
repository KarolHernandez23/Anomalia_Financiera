import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import UploadPage from './pages/Upload';
import AnalysisPage from './pages/Analysis';
import DashboardPage from './pages/Dashboard';
import ReportsPage from './pages/Reports';
import AdminPage from './pages/Admin';
import { User, Page, DataRow, AnalysisResult } from './types';
import clsx from 'clsx';
import { Home } from 'lucide-react';

// Mock data for demo purposes
const MOCK_DATA: DataRow[] = Array.from({ length: 200 }, (_, i) => ({
  ID: `TRX-${1000 + i}`,
  Amount: Math.abs(Math.random() * 10000 + (Math.random() > 0.95 ? 50000 : 0)), // Add random outliers
  RiskScore: Math.random() * 100,
  Velocity: Math.random() * 10,
  Department: ['Sales', 'IT', 'HR', 'Finance'][Math.floor(Math.random() * 4)]
}));

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('Inicio');
  const [data, setData] = useState<DataRow[]>([]);
  const [currentFilename, setCurrentFilename] = useState<string | undefined>();
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogin = (user: User) => {
    setUser(user);
  };

  const handleLogout = () => {
    setUser(null);
    setData([]);
    setAnalysisResult(null);
    setCurrentPage('Inicio');
  };

  const handleDataLoaded = (loadedData: DataRow[], filename: string) => {
    setData(loadedData);
    setCurrentFilename(filename);
    // Reset analysis when new data loads
    setAnalysisResult(null);
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  // Auto-load mock data if going to Analysis without file (Demo UX)
  useEffect(() => {
    if (currentPage === 'Análisis' && data.length === 0) {
      setData(MOCK_DATA);
      setCurrentFilename("demo_data.xlsx (Auto-generado)");
    }
  }, [currentPage, data.length]);

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'Inicio':
        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in zoom-in duration-300">
             <div className="w-24 h-24 bg-gradient-to-br from-corp-800 to-blue-500 rounded-full flex items-center justify-center text-white shadow-xl">
               <Home size={48} />
             </div>
             <div>
               <h1 className={clsx("text-4xl font-bold mb-4", darkMode ? "text-white" : "text-gray-800")}>
                 Bienvenido, {user.username}
               </h1>
               <p className={clsx("max-w-lg mx-auto text-lg", darkMode ? "text-gray-400" : "text-gray-600")}>
                 Plataforma corporativa para la detección de anomalías financieras mediante algoritmos estadísticos avanzados.
               </p>
             </div>
             <button 
               onClick={() => setCurrentPage('Cargar archivo')}
               className="px-8 py-3 bg-corp-800 hover:bg-corp-700 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
             >
               Comenzar Análisis
             </button>
          </div>
        );
      case 'Cargar archivo':
        return <UploadPage onDataLoaded={handleDataLoaded} darkMode={darkMode} currentFilename={currentFilename} />;
      case 'Análisis':
        return <AnalysisPage data={data} onAnalysisComplete={setAnalysisResult} darkMode={darkMode} lastResult={analysisResult} />;
      case 'Dashboard':
        return <DashboardPage result={analysisResult} darkMode={darkMode} />;
      case 'Reportes':
        return <ReportsPage result={analysisResult} user={user} darkMode={darkMode} />;
      case 'Administración':
        return <AdminPage darkMode={darkMode} />;
      default:
        return <div>Página no encontrada</div>;
    }
  };

  return (
    <div className={clsx("flex h-screen overflow-hidden transition-colors duration-300", darkMode ? "bg-gray-900" : "bg-slate-50")}>
      <Sidebar 
        user={user} 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
      />
      
      <main className="flex-1 overflow-auto relative">
         {/* Top bar for mobile or extra info could go here */}
         <div className="p-8 min-h-full">
           {renderPage()}
         </div>
      </main>
    </div>
  );
}

export default App;
