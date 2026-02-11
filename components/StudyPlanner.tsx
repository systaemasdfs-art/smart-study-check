
import React, { useState } from 'react';
import { AssessmentResults, StudyPlan } from '../types';
import { analyzeLearningStyle } from '../services/geminiService';
import { Loader2, Lightbulb, CheckCircle, ChevronRight, GraduationCap } from 'lucide-react';

interface Props {
  results: AssessmentResults;
  onBack: () => void;
}

const StudyPlanner: React.FC<Props> = ({ results }) => {
  const [subject, setSubject] = useState('');
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!subject) return;
    setLoading(true);
    try {
      const generatedPlan = await analyzeLearningStyle(results, subject);
      setPlan(generatedPlan);
    } catch (error) {
      console.error(error);
      alert('เกิดข้อผิดพลาดในการสร้างแผนการเรียน กรุณาลองใหม่ภายหลัง');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {!plan ? (
        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-green-50 text-center space-y-8 relative">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <GraduationCap className="w-10 h-10 text-green-600" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">สร้างแผนการเรียนส่วนตัว</h2>
            <p className="text-gray-500 text-lg">ระบุวิชาที่คุณต้องการเน้น เพื่อให้ AI ออกแบบแผนที่เหมาะกับสไตล์ของคุณ</p>
          </div>
          
          <div className="max-w-md mx-auto space-y-6">
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="เช่น วิชาชีววิทยา, ภาษาอังกฤษ..."
              className="w-full px-8 py-4 bg-gray-50 border-2 border-transparent focus:border-green-300 focus:bg-white rounded-3xl text-xl transition-all outline-none text-center"
            />
            <button
              onClick={generatePlan}
              disabled={loading || !subject}
              className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-200 text-white py-4 rounded-3xl font-bold text-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? <><Loader2 className="animate-spin" /> กำลังสร้างแผน...</> : <>เริ่มวางแผนกันเลย <ChevronRight /></>}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in zoom-in-95 duration-500">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-gray-800">แผนการเรียน {subject} 7 วัน</h2>
            <div className="flex gap-4">
              <button 
                onClick={() => setPlan(null)}
                className="text-green-600 hover:text-green-700 font-medium"
              >
                เปลี่ยนวิชา
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {plan.days.map((dayPlan, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-green-50 flex gap-6 hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-16 h-16 bg-green-50 rounded-2xl flex flex-col items-center justify-center text-green-600 font-bold border border-green-100">
                    <span className="text-xs uppercase opacity-70">วันที่</span>
                    <span className="text-xl">{idx + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-700 mb-3">{dayPlan.day}</h4>
                    <ul className="space-y-3">
                      {dayPlan.tasks.map((task, tidx) => (
                        <li key={tidx} className="flex items-start gap-3 text-gray-600">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <div className="bg-green-600 text-white p-8 rounded-[40px] shadow-lg sticky top-8">
                <div className="flex items-center gap-3 mb-6">
                  <Lightbulb className="w-8 h-8 text-yellow-300" />
                  <h3 className="text-xl font-bold">เทคนิคแนะนำ</h3>
                </div>
                <ul className="space-y-4">
                  {plan.tips.map((tip, idx) => (
                    <li key={idx} className="bg-white/10 p-4 rounded-2xl text-sm leading-relaxed backdrop-blur-sm">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyPlanner;
