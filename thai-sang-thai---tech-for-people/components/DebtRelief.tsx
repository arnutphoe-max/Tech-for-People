
import React, { useState } from 'react';
import { Card, Button, Header } from './Shared';
import { DebtItem } from '../types';
import { getDebtAdvice } from '../services/geminiService';

const DebtRelief: React.FC = () => {
  const [debts, setDebts] = useState<DebtItem[]>([]);
  const [newDebt, setNewDebt] = useState<Partial<DebtItem>>({ type: 'หนี้บัตรเครดิต', amount: 0, interestRate: 0, source: 'formal' });
  const [advice, setAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const addDebt = () => {
    if (newDebt.amount && newDebt.amount > 0) {
      const debt: DebtItem = {
        id: Math.random().toString(36).substr(2, 9),
        type: newDebt.type || 'อื่นๆ',
        amount: newDebt.amount || 0,
        interestRate: newDebt.interestRate || 0,
        source: newDebt.source as 'formal' | 'informal'
      };
      setDebts([...debts, debt]);
      setNewDebt({ type: 'หนี้บัตรเครดิต', amount: 0, interestRate: 0, source: 'formal' });
    }
  };

  const removeDebt = (id: string) => setDebts(debts.filter(d => d.id !== id));

  const handleGetAdvice = async () => {
    if (debts.length === 0) return;
    setIsLoading(true);
    const result = await getDebtAdvice(debts);
    setAdvice(result || "เกิดข้อผิดพลาด");
    setIsLoading(false);
  };

  const totalDebt = debts.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <Header 
        title="ไทยสร้างไทย อาสาแก้หนี้" 
        subtitle="ประเมินสถานะและขอรับคำปรึกษาทางกฎหมายเบื้องต้นเพื่อปลดล็อกพันธนาการหนี้" 
      />

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <h3 className="text-xl font-semibold mb-4 text-[#6A0DAD]">เพิ่มข้อมูลหนี้ของคุณ</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm text-gray-500 mb-1">ประเภทหนี้</label>
                <select 
                  className="w-full border rounded-lg p-2"
                  value={newDebt.type}
                  onChange={e => setNewDebt({...newDebt, type: e.target.value})}
                >
                  <option>หนี้บัตรเครดิต</option>
                  <option>หนี้นอกระบบ</option>
                  <option>หนี้ กยศ.</option>
                  <option>หนี้บ้าน/รถ</option>
                  <option>หนี้สหกรณ์</option>
                  <option>อื่นๆ</option>
                </select>
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm text-gray-500 mb-1">แหล่งที่มา</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setNewDebt({...newDebt, source: 'formal'})}
                    className={`flex-1 py-2 px-3 border rounded-lg text-sm ${newDebt.source === 'formal' ? 'bg-purple-100 border-[#6A0DAD] text-[#6A0DAD]' : ''}`}
                  >ในระบบ</button>
                  <button 
                    onClick={() => setNewDebt({...newDebt, source: 'informal'})}
                    className={`flex-1 py-2 px-3 border rounded-lg text-sm ${newDebt.source === 'informal' ? 'bg-red-50 border-red-500 text-red-600' : ''}`}
                  >นอกระบบ</button>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">จำนวนเงิน (บาท)</label>
                <input 
                  type="number" 
                  className="w-full border rounded-lg p-2" 
                  value={newDebt.amount || ''}
                  onChange={e => setNewDebt({...newDebt, amount: parseFloat(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">ดอกเบี้ยต่อปี (%)</label>
                <input 
                  type="number" 
                  className="w-full border rounded-lg p-2"
                  value={newDebt.interestRate || ''}
                  onChange={e => setNewDebt({...newDebt, interestRate: parseFloat(e.target.value)})}
                />
              </div>
            </div>
            <div className="mt-4">
              <Button fullWidth onClick={addDebt} variant="secondary">
                <span>➕</span> เพิ่มรายการหนี้
              </Button>
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold mb-4">รายการหนี้ของคุณ</h3>
            {debts.length === 0 ? (
              <p className="text-gray-400 text-center py-8">ยังไม่มีข้อมูลหนี้</p>
            ) : (
              <div className="space-y-3">
                {debts.map(debt => (
                  <div key={debt.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div>
                      <div className="font-bold flex items-center gap-2">
                        {debt.type} 
                        {debt.source === 'informal' && <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full">นอกระบบ</span>}
                      </div>
                      <div className="text-sm text-gray-500">
                        ฿{debt.amount.toLocaleString()} | ดอกเบี้ย {debt.interestRate}%
                      </div>
                    </div>
                    <button onClick={() => removeDebt(debt.id)} className="text-red-400 hover:text-red-600 p-2">
                      🗑️
                    </button>
                  </div>
                ))}
                <div className="pt-4 border-t flex justify-between items-center font-bold text-lg">
                  <span>รวมทั้งสิ้น:</span>
                  <span className="text-[#6A0DAD]">฿{totalDebt.toLocaleString()}</span>
                </div>
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-purple-50 to-white">
            <h3 className="text-xl font-bold mb-2">สรุปและคำแนะนำ AI</h3>
            <p className="text-sm text-gray-600 mb-6">รับแผนการจัดการหนี้เบื้องต้นจากระบบอัจฉริยะที่ออกแบบตามนโยบายพรรค</p>
            <Button 
              fullWidth 
              onClick={handleGetAdvice} 
              disabled={debts.length === 0 || isLoading}
            >
              {isLoading ? 'กำลังประมวลผล...' : 'ขอรับแผนแก้หนี้'}
            </Button>
          </Card>

          {advice && (
            <div className="bg-[#6A0DAD] text-white p-6 rounded-2xl shadow-xl">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <span>💡</span> แผนแก้หนี้ของคุณ
              </h4>
              <div className="text-sm leading-relaxed whitespace-pre-wrap opacity-90">
                {advice}
              </div>
              <div className="mt-4 pt-4 border-t border-purple-400 text-xs">
                * นี่คือคำแนะนำเบื้องต้น โปรดปรึกษาอาสาสมัครนักกฎหมายเพื่อดำเนินการทางกฎหมาย
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DebtRelief;
