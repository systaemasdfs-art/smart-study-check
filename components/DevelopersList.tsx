
import React from 'react';
import { User, ArrowLeft, Users, ShieldCheck } from 'lucide-react';

interface Props {
  onBack: () => void;
}

const developers = [
  "นายศุภนันท์ เพชรมา",
  "นายกล้าภวิษย์ ชนะผอม",
  "นายภูริวัฒน์ โถบำรุง",
  "นายเอนกพงศ์ ศรีรักษา",
  "นายภีรัณ กลับผดุง",
  "นายกฤติพงศ์ ศิวายพราหมณ์",
  "นายถิรายุ รักกะเปา",
  "นายปราชญ์ แก้วคงศรี",
  "นายจีรศักดิ์ ช่างสอน",
  "นางสาวธัญญารัตน์ ฤทธิธรรม"
];

const DevelopersList: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-4 bg-green-100 rounded-3xl mb-4">
          <Users className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-4xl font-black text-green-900">ทีมผู้พัฒนา</h2>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          พวกเราคือกลุ่มผู้ที่ต้องการสร้างสรรค์เครื่องมือเพื่อพัฒนาศักยภาพการเรียนรู้
          ของเยาวชนไทยผ่านเทคโนโลยีที่เข้าถึงง่ายและเป็นมิตร
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {developers.map((name, index) => (
          <div 
            key={index} 
            className="bg-white p-6 rounded-[32px] border border-green-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex items-center gap-4"
          >
            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center group-hover:bg-green-500 transition-colors">
              <User className="text-green-500 group-hover:text-white transition-colors w-6 h-6" />
            </div>
            <div>
              <div className="text-xs text-green-600 font-black uppercase tracking-widest opacity-60 mb-1">Developer {index + 1}</div>
              <div className="text-lg font-bold text-gray-800">{name}</div>
            </div>
          </div>
        ))}
        
        {/* Special card for Project Vision */}
        <div className="bg-gradient-to-br from-green-500 to-teal-600 p-8 rounded-[40px] shadow-lg text-white sm:col-span-2 lg:col-span-3 flex flex-col md:flex-row items-center gap-8 mt-4 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
            <ShieldCheck className="w-40 h-40" />
          </div>
          <div className="z-10 text-center md:text-left">
            <h3 className="text-2xl font-black mb-3">เป้าหมายของโครงการ</h3>
            <p className="text-green-50 leading-relaxed text-lg max-w-2xl">
              โครงการ "Smart Study Check" มุ่งเน้นการสร้างแรงบันดาลใจและให้คำปรึกษาเชิงวิชาการที่เหมาะสมกับสไตล์ส่วนบุคคล 
              โดยใช้หลักจิตวิทยาและเทคโนโลยีสมัยใหม่ เพื่อส่งเสริมการศึกษาที่เท่าเทียมและมีประสิทธิภาพ
            </p>
          </div>
          <div className="z-10 shrink-0">
             <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/30 text-center">
                <div className="text-sm font-bold uppercase tracking-widest opacity-80 mb-1">Status</div>
                <div className="text-xl font-black">Active Project</div>
             </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-10 py-4 rounded-[2rem] font-black text-lg transition-all"
        >
          <ArrowLeft className="w-5 h-5" /> กลับไปหน้าหลัก
        </button>
      </div>
    </div>
  );
};

export default DevelopersList;
