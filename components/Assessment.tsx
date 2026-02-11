
import React, { useState, useRef } from 'react';
import { QUESTIONS } from '../constants';
import { AssessmentResults, LearningStyleType } from '../types';
import { CheckCircle2, ChevronRight, ChevronLeft, X, Layout, Headphones, BookOpen, Activity } from 'lucide-react';

interface Props {
  onComplete: (results: AssessmentResults) => void;
  onExit: () => void;
}

const Assessment: React.FC<Props> = ({ onComplete, onExit }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, LearningStyleType>>({});
  const topRef = useRef<HTMLDivElement>(null);

  const handleAnswer = (questionId: number, category: LearningStyleType) => {
    setAnswers(prev => ({ ...prev, [questionId]: category }));
  };

  const scrollToTop = () => {
    if (topRef.current) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = topRef.current.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const nextStep = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
      scrollToTop();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      scrollToTop();
    }
  };

  const calculateResults = () => {
    const scores: Record<LearningStyleType, number> = {
      Visual: 0,
      Auditory: 0,
      Reading: 0,
      Kinesthetic: 0
    };

    // Fix: Explicitly cast Object.values to LearningStyleType[] to avoid 'unknown' index type error
    (Object.values(answers) as LearningStyleType[]).forEach(category => {
      scores[category] += 1;
    });

    const dominantStyle = (Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0]) as LearningStyleType;

    onComplete({
      visual: scores.Visual,
      auditory: scores.Auditory,
      reading: scores.Reading,
      kinesthetic: scores.Kinesthetic,
      dominantStyle
    });
  };

  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;
  const currentQuestion = QUESTIONS[currentStep];
  const isAnswered = !!answers[currentQuestion.id];
  const isLastStep = currentStep === QUESTIONS.length - 1;

  const getStyleIcon = (category: LearningStyleType) => {
    switch (category) {
      case 'Visual': return <Layout className="w-5 h-5" />;
      case 'Auditory': return <Headphones className="w-5 h-5" />;
      case 'Reading': return <BookOpen className="w-5 h-5" />;
      case 'Kinesthetic': return <Activity className="w-5 h-5" />;
    }
  };

  const getStyleColor = (category: LearningStyleType) => {
    switch (category) {
      case 'Visual': return 'text-blue-500 bg-blue-50';
      case 'Auditory': return 'text-purple-500 bg-purple-50';
      case 'Reading': return 'text-green-500 bg-green-50';
      case 'Kinesthetic': return 'text-orange-500 bg-orange-50';
    }
  };

  return (
    <div ref={topRef} className="max-w-3xl mx-auto p-6 md:p-10 bg-white rounded-[40px] shadow-sm border border-green-50 relative scroll-mt-32">
      {/* Simple exit button in top right of card */}
      <div className="absolute top-8 right-8">
        <button 
          onClick={onExit}
          className="p-2 text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-full transition-all"
          title="ออกจากการประเมิน"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="mb-10 pr-12">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-bold text-green-600 uppercase tracking-widest">คำถามที่ {currentStep + 1} จาก {QUESTIONS.length}</span>
          <span className="text-sm text-gray-400 font-medium">{Math.round(progress)}%</span>
        </div>
        <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-green-400 transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="min-h-[400px] flex flex-col">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10 text-center leading-snug">
          {currentQuestion.scenario}
        </h2>

        <div className="grid gap-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(currentQuestion.id, option.category)}
              className={`group p-6 rounded-[2rem] border-2 transition-all duration-300 text-left flex items-center gap-5
                ${answers[currentQuestion.id] === option.category 
                  ? 'border-green-400 bg-green-50 shadow-md ring-2 ring-green-100 ring-offset-2' 
                  : 'border-gray-50 hover:border-green-200 hover:bg-white hover:shadow-sm text-gray-600'
                }`}
            >
              <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center transition-colors
                ${answers[currentQuestion.id] === option.category ? getStyleColor(option.category) : 'bg-gray-50 text-gray-300 group-hover:bg-green-50 group-hover:text-green-400'}`}>
                {getStyleIcon(option.category)}
              </div>
              <span className={`text-lg md:text-xl flex-1 ${answers[currentQuestion.id] === option.category ? 'font-bold text-green-900' : 'font-medium'}`}>
                {option.text}
              </span>
              {answers[currentQuestion.id] === option.category && (
                <CheckCircle2 className="w-6 h-6 text-green-500 animate-in zoom-in duration-300" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 flex justify-between items-center">
        <button
          disabled={currentStep === 0}
          onClick={prevStep}
          className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all font-bold
            ${currentStep === 0 ? 'opacity-0 cursor-default pointer-events-none' : 'text-gray-400 hover:text-green-600 hover:bg-green-50'}
          `}
        >
          <ChevronLeft className="w-5 h-5" /> ย้อนกลับ
        </button>
        
        <div className="flex gap-4">
          {!isLastStep ? (
            <button
              onClick={nextStep}
              disabled={!isAnswered}
              className={`flex items-center gap-2 px-10 py-4 rounded-3xl font-bold text-lg transition-all
                ${isAnswered 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-gray-50 text-gray-300 cursor-not-allowed'}
              `}
            >
              ข้อถัดไป <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={calculateResults}
              disabled={!isAnswered}
              className={`px-12 py-4 rounded-3xl font-bold text-lg shadow-xl transition-all flex items-center gap-2
                ${isAnswered 
                  ? 'bg-green-500 hover:bg-green-600 text-white shadow-green-200 active:scale-95' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'}
              `}
            >
              ดูผลการประเมิน <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assessment;
