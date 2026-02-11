
import React, { useState } from 'react';
import { AssessmentResults, LearningStyleType } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { STYLE_DESCRIPTIONS, STYLE_NAMES, STYLE_STRENGTHS, STYLE_WEAKNESSES, STYLE_TIPS } from '../constants';
import { BookOpen, Headphones, Eye, Activity, Sparkles, CheckCircle, AlertCircle, Info, Lightbulb, RotateCcw } from 'lucide-react';

interface Props {
  results: AssessmentResults;
  onBack: () => void;
}

const AnalysisDashboard: React.FC<Props> = ({ results, onBack }) => {
  const [selectedStyle, setSelectedStyle] = useState<LearningStyleType>(results.dominantStyle);

  // Total points is now 15 based on the new questions count
  const totalPoints = 15;

  const chartData = [
    { subject: 'Visual', A: results.visual },
    { subject: 'Auditory', A: results.auditory },
    { subject: 'Reading', A: results.reading },
    { subject: 'Kinesthetic', A: results.kinesthetic },
  ];

  const getIcon = (style: LearningStyleType) => {
    switch (style) {
      case 'Visual': return <Eye className="w-8 h-8 text-blue-500" />;
      case 'Auditory': return <Headphones className="w-8 h-8 text-purple-500" />;
      case 'Reading': return <BookOpen className="w-8 h-8 text-green-500" />;
      case 'Kinesthetic': return <Activity className="w-8 h-8 text-orange-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white p-8 md:p-12 rounded-[50px] shadow-sm border border-green-50 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-green-300 via-green-500 to-green-300"></div>
        <div className="inline-flex items-center justify-center p-5 bg-green-100 rounded-3xl mb-8">
          <Sparkles className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">สไตล์การเรียนหลักของคุณคือ...</h2>
        <div className="text-4xl md:text-6xl font-black text-green-600 mb-6 drop-shadow-sm">{STYLE_NAMES[results.dominantStyle]}</div>
        <p className="text-gray-600 max-w-2xl mx-auto text-xl leading-relaxed font-medium">
          {STYLE_DESCRIPTIONS[results.dominantStyle]}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-green-50 flex flex-col items-center justify-center min-h-[450px]">
          <h3 className="text-sm font-bold text-gray-400 mb-6 uppercase tracking-[0.2em]">สัดส่วนทักษะการเรียนรู้</h3>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
              <PolarGrid stroke="#e5e7eb" strokeWidth={1} />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 14, fontWeight: 600 }} />
              <Radar
                name="Score"
                dataKey="A"
                stroke="#10b981"
                strokeWidth={3}
                fill="#10b981"
                fillOpacity={0.25}
              />
            </RadarChart>
          </ResponsiveContainer>
          <p className="text-gray-400 text-sm mt-4 italic">*ผลลัพธ์วัดจาก 15 สถานการณ์ที่แตกต่างกัน</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2 px-4">
            <Info className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-400 font-bold uppercase tracking-wider">กดเพื่อดูเจาะลึกแต่ละสไตล์</span>
          </div>
          {Object.entries(STYLE_NAMES).map(([key, name]) => {
            const score = results[key.toLowerCase() as keyof AssessmentResults] as number;
            const percentage = (score / totalPoints) * 100;
            return (
              <button
                key={key}
                onClick={() => setSelectedStyle(key as LearningStyleType)}
                className={`w-full p-6 rounded-[2.5rem] border-2 transition-all duration-300 flex items-center gap-5 text-left group
                ${selectedStyle === key 
                  ? 'bg-green-50 border-green-400 shadow-lg -translate-y-1' 
                  : 'bg-white border-gray-100 hover:border-green-200 shadow-sm'}`}
              >
                <div className={`p-4 rounded-2xl shadow-sm transition-transform group-hover:scale-110 ${selectedStyle === key ? 'bg-white' : 'bg-gray-50'}`}>
                  {getIcon(key as LearningStyleType)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                     <div className="text-[11px] text-gray-400 font-black uppercase tracking-widest">{key === results.dominantStyle ? 'สไตล์หลัก' : 'สไตล์รอง'}</div>
                     {selectedStyle === key && <div className="text-[10px] bg-green-200 text-green-800 px-2.5 py-0.5 rounded-full font-black uppercase">Active</div>}
                  </div>
                  <div className="text-gray-900 font-black text-lg">{name}</div>
                  <div className="h-3 w-full bg-gray-100 rounded-full mt-2.5 overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ease-out ${key === results.dominantStyle ? 'bg-green-500' : 'bg-green-300'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
                <div className="flex flex-col items-end min-w-[60px]">
                  <span className="text-2xl font-black text-gray-800">{Math.round(percentage)}%</span>
                  <span className="text-xs text-gray-400 font-medium">คะแนน: {score}/{totalPoints}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Details Section (Strengths, Weaknesses, Tips) */}
      <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500" key={selectedStyle}>
        <div className="flex items-center gap-4 px-2">
           <div className="w-3 h-10 bg-green-500 rounded-full shadow-sm shadow-green-200"></div>
           <div>
             <h3 className="text-2xl md:text-3xl font-black text-gray-800">จุดเด่น จุดด้อย และข้อแนะนำ: {STYLE_NAMES[selectedStyle]}</h3>
             <p className="text-gray-400 font-bold uppercase text-sm tracking-widest">Strengths, Weaknesses and Recommendations</p>
           </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-[45px] shadow-sm border border-green-100 hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-8 text-green-700">
              <div className="bg-green-100 p-2.5 rounded-2xl">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black">จุดเด่น</h3>
            </div>
            <ul className="space-y-4">
              {STYLE_STRENGTHS[selectedStyle].map((strength, i) => (
                <li key={i} className="flex items-start gap-4 text-gray-700 bg-green-50/40 p-5 rounded-[2rem] border border-green-100/30 group hover:bg-green-50 transition-colors">
                  <div className="w-2.5 h-2.5 bg-green-400 rounded-full mt-2.5 flex-shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="text-lg font-medium leading-relaxed">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-10 rounded-[45px] shadow-sm border border-orange-100 hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-8 text-orange-700">
              <div className="bg-orange-100 p-2.5 rounded-2xl">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black">จุดด้อย</h3>
            </div>
            <ul className="space-y-4">
              {STYLE_WEAKNESSES[selectedStyle].map((weakness, i) => (
                <li key={i} className="flex items-start gap-4 text-gray-700 bg-orange-50/40 p-5 rounded-[2rem] border border-orange-100/30 group hover:bg-orange-50 transition-colors">
                  <div className="w-2.5 h-2.5 bg-orange-400 rounded-full mt-2.5 flex-shrink-0 group-hover:scale-125 transition-transform" />
                  <span className="text-lg font-medium leading-relaxed">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* New Technical Tips Section */}
        <div className="bg-green-600 text-white p-10 md:p-16 rounded-[60px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-12 opacity-[0.05] group-hover:rotate-12 transition-transform duration-700">
             <Lightbulb className="w-64 h-64" />
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-5">
              <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-xl border border-white/30">
                <Lightbulb className="w-10 h-10 text-yellow-300 drop-shadow-lg" />
              </div>
              <div>
                <h3 className="text-3xl font-black">ข้อแนะนำ</h3>
                <p className="text-green-100 font-medium opacity-80 uppercase tracking-widest text-sm mt-1">Recommended Study Hack</p>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {STYLE_TIPS[selectedStyle].map((tip, idx) => (
              <div key={idx} className="bg-white/10 hover:bg-white/20 p-7 rounded-[2.5rem] backdrop-blur-md border border-white/20 transition-all transform hover:-translate-y-1 flex items-center gap-5">
                <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center font-black text-xl shrink-0 shadow-inner">
                  {idx + 1}
                </div>
                <p className="text-xl leading-relaxed font-medium">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center pb-16 pt-12 flex flex-col items-center gap-6">
        <button
          onClick={onBack}
          className="flex items-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-700 px-12 py-5 rounded-[2rem] font-black text-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-gray-200/50"
        >
          <RotateCcw className="w-6 h-6" /> เริ่มทำการประเมินใหม่
        </button>
        <p className="text-gray-400 font-medium italic">คะแนนของคุณถูกวิเคราะห์ผ่านระบบ V-A-R-K โมเดลมาตรฐานสากล</p>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
