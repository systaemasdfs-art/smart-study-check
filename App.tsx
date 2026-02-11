
import React, { useState } from 'react';
import { AssessmentResults } from './types';
import Assessment from './components/Assessment';
import AnalysisDashboard from './components/AnalysisDashboard';
import DevelopersList from './components/DevelopersList';
import { Sparkles, Brain, Layout, Heart, ArrowRight, Home, Users } from 'lucide-react';

enum AppState {
  Home,
  Assessment,
  Results,
  Developers
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.Home);
  const [results, setResults] = useState<AssessmentResults | null>(null);

  const startAssessment = () => setState(AppState.Assessment);
  
  const handleAssessmentComplete = (data: AssessmentResults) => {
    setResults(data);
    setState(AppState.Results);
  };

  const handleExitToHome = () => {
    setState(AppState.Home);
    setResults(null);
  };

  const showDevelopers = (e: React.MouseEvent) => {
    e.preventDefault();
    setState(AppState.Developers);
  };

  return (
    <div className="min-h-screen bg-[#fdfcf8] text-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={handleExitToHome}
            >
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                <Brain className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-green-900">Smart Study Check</span>
            </div>
            
            {state !== AppState.Home && (
              <button 
                onClick={handleExitToHome}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-green-700 bg-green-50 hover:bg-green-100 transition-all text-sm font-semibold border border-green-100 animate-in fade-in slide-in-from-left-4 duration-300"
              >
                <Home className="w-4 h-4" /> หน้าหลัก
              </button>
            )}
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-green-600 transition-colors">วิธีใช้งาน</a>
            <button onClick={showDevelopers} className="hover:text-green-600 transition-colors">เกี่ยวกับเรา</button>
            {state === AppState.Home && (
              <button 
                onClick={startAssessment}
                className="bg-green-50 text-green-700 px-6 py-2.5 rounded-full hover:bg-green-100 transition-all font-semibold"
              >
                เริ่มการประเมิน
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-32 px-6 pb-20">
        {state === AppState.Home && (
          <div className="max-w-5xl mx-auto text-center space-y-12 animate-in fade-in duration-1000">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium border border-green-100 mb-4">
              <Sparkles className="w-4 h-4" /> วิเคราะห์ทักษะด้วยระบบอัจฉริยะ
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-green-900 leading-[1.15]">
              ปลดล็อกศักยภาพการเรียน <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-500">ในสไตล์ที่เป็นคุณ</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
              ค้นหาตัวตนการเรียนรู้ผ่านการประเมิน 15 ข้อ 
              พร้อมรับคำแนะนำเทคนิคการเรียนที่เหมาะสมกับคุณโดยเฉพาะ 
              เพื่อผลลัพธ์ที่ดีที่สุดในบรรยากาศที่ผ่อนคลาย
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button 
                onClick={startAssessment}
                className="bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-[2rem] font-bold text-xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center gap-3"
              >
                เริ่มการประเมิน <ArrowRight className="w-6 h-6" />
              </button>
              <button 
                onClick={showDevelopers}
                className="bg-white border-2 border-green-100 text-green-600 hover:bg-green-50 px-10 py-5 rounded-[2rem] font-bold text-xl transition-all flex items-center gap-3"
              >
                <Users className="w-6 h-6" /> ทีมผู้พัฒนา
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-24">
              {[
                { 
                  icon: <Brain className="w-8 h-8 text-green-500" />, 
                  title: "ประเมินสไตล์การเรียน", 
                  desc: "ค้นหาว่าคุณเรียนรู้ได้ดีที่สุดด้วยวิธีไหนผ่านคำถามที่คัดสรรมาอย่างดี" 
                },
                { 
                  icon: <Layout className="w-8 h-8 text-blue-500" />, 
                  title: "เจาะลึกจุดเด่นจุดด้อย", 
                  desc: "วิเคราะห์จุดที่ทำได้ดีและจุดที่ควรระวังในแต่ละสไตล์การเรียนรู้" 
                },
                { 
                  icon: <Heart className="w-8 h-8 text-red-400" />, 
                  title: "เทคนิคการเรียนเฉพาะตัว", 
                  desc: "รวบรวมเทคนิคที่ช่วยให้คุณจำแม่นและเรียนสนุกขึ้นตามแบบฉบับของคุณ" 
                }
              ].map((f, i) => (
                <div key={i} className="p-10 bg-white rounded-[40px] border border-gray-50 shadow-sm hover:shadow-md transition-shadow group text-left">
                  <div className="mb-6 p-4 bg-gray-50 rounded-3xl w-fit group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{f.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {state === AppState.Assessment && (
          <div className="animate-in slide-in-from-right-10 duration-500">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <h2 className="text-3xl font-bold text-green-900 mb-4">แบบประเมินสไตล์การเรียน</h2>
              <p className="text-gray-500">โปรดเลือกคำตอบที่ตรงกับความรู้สึกของคุณมากที่สุด</p>
            </div>
            <Assessment onComplete={handleAssessmentComplete} onExit={handleExitToHome} />
          </div>
        )}

        {state === AppState.Results && results && (
          <AnalysisDashboard results={results} onBack={handleExitToHome} />
        )}

        {state === AppState.Developers && (
          <DevelopersList onBack={handleExitToHome} />
        )}
      </main>

      <footer className="border-t border-gray-100 bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleExitToHome}>
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Brain className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-green-900">Smart Study Check</span>
          </div>
          <div className="text-gray-400 text-sm">
            © 2024 Smart Study Check. พัฒนาขึ้นเพื่อช่วยให้นักเรียนไทยเรียนรู้อย่างมีความสุข
          </div>
          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-green-500 transition-colors">Facebook</a>
            <a href="#" className="hover:text-green-500 transition-colors">Twitter</a>
            <button onClick={showDevelopers} className="hover:text-green-500 transition-colors">เกี่ยวกับเรา</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
