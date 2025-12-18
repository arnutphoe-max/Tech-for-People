
import React, { useState } from 'react';
import { Card, Button, Header } from './Shared';
import { Course } from '../types';
import { getSkillRecommendation } from '../services/geminiService';

const MOCK_COURSES: Course[] = [
  { id: '1', title: 'E-commerce สำหรับมือใหม่', category: 'Digital', duration: '4 ชม.', description: 'เปิดร้านค้าออนไลน์และเทคนิคการขายผ่าน Social Media', icon: '🛒' },
  { id: '2', title: 'เกษตรแม่นยำยุคใหม่', category: 'Agri-Tech', duration: '6 ชม.', description: 'ใช้เทคโนโลยีเพิ่มผลผลิตและลดต้นทุนทางการเกษตร', icon: '🌱' },
  { id: '3', title: 'ช่างซ่อมบำรุง Solar Cell', category: 'Technician', duration: '12 ชม.', description: 'ทักษะอาชีพยุคใหม่ที่ตลาดต้องการตัวอย่างสูง', icon: '☀️' },
  { id: '4', title: 'การทำ Content ด้วยมือถือ', category: 'Creative', duration: '3 ชม.', description: 'สร้างวิดีโอ TikTok และ Reels เพื่อการค้า', icon: '📱' },
];

const SkillConnect: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAiAdvice = async () => {
    if (!aiInput.trim()) return;
    setIsAiLoading(true);
    const advice = await getSkillRecommendation(aiInput);
    setAiResponse(advice);
    setIsAiLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <Header 
        title="เรียนฟรีมีงานทำ" 
        subtitle="อัปเกรดทักษะ สร้างอาชีพใหม่ เข้าถึงแหล่งเงินทุนและงานที่ตรงกับคุณ" 
      />

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="mb-8 flex gap-4">
            <input 
              type="text" 
              placeholder="ค้นหาทักษะที่คุณสนใจ..." 
              className="flex-1 border rounded-xl px-4 py-3 shadow-sm focus:ring-2 focus:ring-purple-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {MOCK_COURSES.filter(c => c.title.includes(searchTerm)).map(course => (
              <Card key={course.id} className="hover:border-purple-200 border-2 border-transparent transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{course.icon}</div>
                  <span className="bg-purple-100 text-[#6A0DAD] px-3 py-1 rounded-full text-xs font-bold">
                    {course.category}
                  </span>
                </div>
                <h4 className="text-xl font-bold mb-2">{course.title}</h4>
                <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-gray-400">ระยะเวลา: {course.duration}</span>
                  <Button variant="outline">เริ่มเรียนฟรี</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-[#6A0DAD] text-white">
            <h3 className="text-xl font-bold mb-2">AI แนะนำอาชีพ</h3>
            <p className="text-sm opacity-80 mb-4">บอกความสนใจหรือพื้นฐานของคุณ แล้ว AI จะช่วยออกแบบเส้นทางอาชีพให้</p>
            <textarea 
              rows={4}
              placeholder="เช่น 'ผมเป็นคนขับรถบรรทุก แต่อยากเรียนรู้เรื่องการขายของออนไลน์...'"
              className="w-full bg-purple-900 border-none rounded-xl p-4 text-sm mb-4 focus:ring-2 focus:ring-purple-300 outline-none placeholder:text-purple-300"
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
            />
            <Button 
              fullWidth 
              variant="secondary" 
              onClick={handleAiAdvice}
              disabled={isAiLoading || !aiInput.trim()}
            >
              {isAiLoading ? 'กำลังคิด...' : 'ขอคำแนะนำ AI'}
            </Button>
          </Card>

          {aiResponse && (
            <Card className="border-l-4 border-[#6A0DAD]">
              <h4 className="font-bold text-[#6A0DAD] mb-3 flex items-center gap-2">
                <span>🎯</span> เส้นทางของคุณ
              </h4>
              <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {aiResponse}
              </div>
            </Card>
          )}

          <Card>
            <h4 className="font-bold mb-4">ระบบกดรับ Voucher</h4>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100 flex items-center gap-3">
                <div className="text-2xl">🎫</div>
                <div>
                  <div className="text-sm font-bold">สิทธิ์เรียนฟรีหมวดดิจิทัล</div>
                  <div className="text-xs text-gray-500">คุณมี 2 สิทธิ์คงเหลือ</div>
                </div>
              </div>
              <Button fullWidth variant="outline">กดรับสิทธิ์เพิ่ม</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SkillConnect;
