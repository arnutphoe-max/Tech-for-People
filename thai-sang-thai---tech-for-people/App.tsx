
import React, { useState } from 'react';
import { View } from './types';
import DebtRelief from './components/DebtRelief';
import SkillConnect from './components/SkillConnect';
import { Button } from './components/Shared';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const Home = () => (
    <>
      <section className="bg-gradient-to-br from-[#6A0DAD] to-[#4b097d] text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            สู้เพื่อคนตัวเล็ก <br/> ด้วยเทคโนโลยีที่เท่าเทียม
          </h1>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
            ไทยสร้างไทยมุ่งเน้นการสร้างโอกาส ลดความเหลื่อมล้ำ 
            และเป็นเกราะป้องกันให้ประชาชนกลับมาตั้งตัวได้อย่างยั่งยืน
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => setCurrentView(View.DEBT_HUB)}>
              เริ่มปลดหนี้
            </Button>
            <Button variant="outline" className="!text-white border-white hover:bg-white/10" onClick={() => setCurrentView(View.SKILL_HUB)}>
              อัปเกรดทักษะ
            </Button>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto -mt-16 px-6 pb-24 relative z-10">
        <div className="grid md:grid-cols-2 gap-8">
          <div 
            onClick={() => setCurrentView(View.DEBT_HUB)}
            className="group bg-white p-10 rounded-3xl shadow-2xl hover:scale-[1.02] transition-all cursor-pointer border border-slate-100"
          >
            <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#6A0DAD] group-hover:text-white transition-colors">
              <span className="text-4xl">💰</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">ไทยสร้างไทย อาสาแก้หนี้</h3>
            <p className="text-gray-600 mb-8 text-lg">
              บันทึกสถานะหนี้ของคุณ เพื่อรับแผนการจัดการที่ชาญฉลาดจาก AI 
              พร้อมเชื่อมต่อกับอาสาสมัครนักกฎหมายและแหล่งทุนดอกเบี้ยต่ำ
            </p>
            <div className="text-[#6A0DAD] font-bold flex items-center gap-2">
              ไปที่หน้าจัดการหนี้ <span>→</span>
            </div>
          </div>

          <div 
            onClick={() => setCurrentView(View.SKILL_HUB)}
            className="group bg-white p-10 rounded-3xl shadow-2xl hover:scale-[1.02] transition-all cursor-pointer border border-slate-100"
          >
            <div className="bg-purple-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#6A0DAD] group-hover:text-white transition-colors">
              <span className="text-4xl">🎓</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">เรียนฟรีมีงานทำ</h3>
            <p className="text-gray-600 mb-8 text-lg">
              คอร์สเรียนทักษะใหม่ที่ตลาดต้องการ (Micro-Learning) 
              พร้อมระบบ Voucher สิทธิ์เรียนฟรีและการแนะนำงานที่ใกล้ตัวคุณ
            </p>
            <div className="text-[#6A0DAD] font-bold flex items-center gap-2">
              ดูคอร์สเรียนทั้งหมด <span>→</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[#6A0DAD] font-bold text-2xl">
            THAI SANG THAI <span className="text-gray-400 font-light">| TECH FOR PEOPLE</span>
          </div>
          <div className="flex gap-8 text-gray-500 text-sm">
            <a href="#" className="hover:text-[#6A0DAD]">นโยบายพรรค</a>
            <a href="#" className="hover:text-[#6A0DAD]">ติดต่อเรา</a>
            <a href="#" className="hover:text-[#6A0DAD]">สมัครสมาชิกพรรค</a>
          </div>
        </div>
      </footer>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 p-4 bg-white/90 backdrop-blur-md border-b border-purple-100 flex items-center justify-between shadow-sm">
        <div 
          onClick={() => setCurrentView(View.HOME)} 
          className="max-w-6xl mx-auto w-full flex justify-between items-center cursor-pointer"
        >
          <div className="font-bold text-[#6A0DAD] text-xl tracking-tight">
            THAI SANG THAI <span className="text-gray-400 font-light hidden sm:inline">| TECH FOR PEOPLE</span>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setCurrentView(View.DEBT_HUB)}
              className={`text-sm font-semibold ${currentView === View.DEBT_HUB ? 'text-[#6A0DAD]' : 'text-gray-500'}`}
            >อาสาแก้หนี้</button>
            <button 
              onClick={() => setCurrentView(View.SKILL_HUB)}
              className={`text-sm font-semibold ${currentView === View.SKILL_HUB ? 'text-[#6A0DAD]' : 'text-gray-500'}`}
            >เรียนฟรีมีงานทำ</button>
          </div>
        </div>
      </nav>

      <div className="flex-1">
        {currentView === View.HOME && <Home />}
        {currentView === View.DEBT_HUB && <DebtRelief />}
        {currentView === View.SKILL_HUB && <SkillConnect />}
      </div>
    </div>
  );
};

export default App;
