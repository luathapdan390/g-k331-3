/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Shield, Crown, BookOpen, Palette, Compass, Heart, HandHelping, Laugh, Zap, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- CONFIGURATION ---
const BOT_TOKEN = '8260200134:AAFlf6xMu9DAYAKWDJVoLFczYRRzWVqijnY';
const CHAT_ID = '6789535208';

// --- DATA ---
interface Question {
  id: number;
  q: string;
  answer: string;
  options?: string[];
}

interface Section {
  part: number;
  title: string;
  instruction: string;
  questions: Question[];
}

const examData: Section[] = [
  {
    part: 1,
    title: "PHẦN 1: TRẮC NGHIỆM (25 CÂU)",
    instruction: "Chọn đáp án đúng nhất (A, B, C hoặc D).",
    questions: [
      { id: 1, q: "The police _______ searching for the suspect at the moment.", options: ["A. is", "B. are", "C. was", "D. has"], answer: "B" },
      { id: 2, q: "All the furniture in this room _______ made of high-quality wood.", options: ["A. is", "B. are", "C. were", "D. have been"], answer: "A" },
      { id: 3, q: "I congratulated him _______ passing the entrance exam.", options: ["A. for", "B. on", "C. from", "D. about"], answer: "B" },
      { id: 4, q: "Bad weather prevented us _______ going on a picnic.", options: ["A. from", "B. to", "C. with", "D. for"], answer: "A" },
      { id: 5, q: "It's high time you _______ your homework. It's already 10 PM.", options: ["A. do", "B. to do", "C. did", "D. doing"], answer: "C" },
      { id: 6, q: "My mother doesn't let me _______ out late at night.", options: ["A. go", "B. to go", "C. going", "D. went"], answer: "A" },
      { id: 7, q: "I would rather you _______ more time on your English grammar.", options: ["A. spend", "B. spent", "C. to spend", "D. spending"], answer: "B" },
      { id: 8, q: "When I was a child, I used to _______ my bicycle to school.", options: ["A. ride", "B. riding", "C. rode", "D. to ride"], answer: "A" },
      { id: 9, q: "This knife is used _______ bread and vegetables.", options: ["A. cut", "B. to cut", "C. cutting", "D. to cutting"], answer: "B" },
      { id: 10, q: "We stopped _______ because we were both very tired.", options: ["A. to work", "B. working", "C. work", "D. worked"], answer: "B" },
      { id: 11, q: "Oh no! I forgot _______ the door before leaving.", options: ["A. to lock", "B. locking", "C. lock", "D. locked"], answer: "A" },
      { id: 12, q: "The grass in the garden is too long. It needs _______.", options: ["A. to cut", "B. cutting", "C. to be cut", "D. Both B & C are correct"], answer: "D" },
      { id: 13, q: "I’ll have the technician _______ my laptop tomorrow.", options: ["A. fix", "B. to fix", "C. fixing", "D. fixed"], answer: "A" },
      { id: 14, q: "She got her brother _______ her with the heavy luggage.", options: ["A. help", "B. to help", "C. helping", "D. helped"], answer: "B" },
      { id: 15, q: "We had the house _______ last week.", options: ["A. paint", "B. to paint", "C. painting", "D. painted"], answer: "D" },
      { id: 16, q: "My teacher advised me _______ harder for the final test.", options: ["A. study", "B. studying", "C. to study", "D. not study"], answer: "C" },
      { id: 17, q: "He apologized _______ the teacher for being late.", options: ["A. to", "B. with", "C. for", "D. about"], answer: "A" },
      { id: 18, q: "He promised _______ back the book to the library on time.", options: ["A. give", "B. giving", "C. to give", "D. gave"], answer: "C" },
      { id: 19, q: "Much _______ about the project has been collected.", options: ["A. information", "B. informations", "C. an information", "D. many informations"], answer: "A" },
      { id: 20, q: "I remember _______ this man somewhere, but I can't recall his name.", options: ["A. to see", "B. seeing", "C. see", "D. saw"], answer: "B" },
      { id: 21, q: "I am getting used _______ up early in the morning.", options: ["A. wake", "B. waking", "C. to wake", "D. to waking"], answer: "D" },
      { id: 22, q: "It takes me 30 minutes _______ to school every day.", options: ["A. walk", "B. walking", "C. to walk", "D. walked"], answer: "C" },
      { id: 23, q: "\"Why don't we go to the cinema?\" - He suggested _______ to the cinema.", options: ["A. go", "B. going", "C. to go", "D. to going"], answer: "B" },
      { id: 24, q: "The _______ are playing happily in the park.", options: ["A. child", "B. children", "C. childrens", "D. child's"], answer: "B" },
      { id: 25, q: "My sister was made _______ the whole house by my mother.", options: ["A. clean", "B. to clean", "C. cleaning", "D. cleaned"], answer: "B" }
    ]
  },
  {
    part: 2,
    title: "PHẦN 2: TÌM LỖI SAI (10 CÂU)",
    instruction: "Chọn ký tự (A, B, C hoặc D) tương ứng với phần gạch chân bị sai.",
    questions: [
      { id: 26, q: "The (A) traffics (B) in the (C) city is (D) very heavy.", options: ["A", "B", "C", "D"], answer: "B" },
      { id: 27, q: "She (A) spends two (B) hours (C) to do (D) her housework.", options: ["A", "B", "C", "D"], answer: "C" },
      { id: 28, q: "My (A) teeth (B) is (C) aching (D) terribly.", options: ["A", "B", "C", "D"], answer: "B" },
      { id: 29, q: "I (A) would rather (B) stay (C) at home (D) than going out.", options: ["A", "B", "C", "D"], answer: "D" },
      { id: 30, q: "It’s (A) about time (B) we (C) start (D) the meeting.", options: ["A", "B", "C", "D"], answer: "C" },
      { id: 31, q: "They (A) invited me (B) joining (C) their (D) birthday party.", options: ["A", "B", "C", "D"], answer: "B" },
      { id: 32, q: "I (A) had (B) my car (C) wash (D) by my son.", options: ["A", "B", "C", "D"], answer: "C" },
      { id: 33, q: "(A) To be (B) a doctor, you (C) need (D) much knowledges.", options: ["A", "B", "C", "D"], answer: "D" },
      { id: 34, q: "(A) On the way (B) home, I (C) stopped (D) buying some milk.", options: ["A", "B", "C", "D"], answer: "C" },
      { id: 35, q: "(A) Public (B) is (C) very interested (D) in the news.", options: ["A", "B", "C", "D"], answer: "B" }
    ]
  },
  {
    part: 3,
    title: "PHẦN 3: VIẾT LẠI CÂU (15 CÂU)",
    instruction: "Hoàn thành phần còn thiếu của câu để nghĩa không đổi.",
    questions: [
      { id: 36, q: "I spend forty minutes doing my morning exercises. => It takes...", answer: "me forty minutes to do my morning exercises" },
      { id: 37, q: "He usually smoked a lot, but he doesn't anymore. => He used...", answer: "to smoke a lot" },
      { id: 38, q: "\"I'm sorry I broke your vase,\" said the boy. => The boy apologized...", answer: "for breaking my vase" },
      { id: 39, q: "They didn't allow us to enter the room. => They prevented...", answer: "us from entering the room" },
      { id: 40, q: "Why don't we go out for a drink? => I suggest...", answer: "going out for a drink" },
      { id: 41, q: "I asked someone to fix my car yesterday. (HAVE) => I had...", answer: "my car fixed yesterday" },
      { id: 42, q: "It’s time for you to go to bed. => It’s time...", answer: "you went to bed" },
      { id: 43, q: "My mother made me clean the room. => I was...", answer: "made to clean the room by my mother" },
      { id: 44, q: "I prefer staying at home to going to the party. => I would rather...", answer: "stay at home than go to the party" },
      { id: 45, q: "He last saw his grandmother 2 years ago. => He hasn't...", answer: "seen his grandmother for 2 years" },
      { id: 46, q: "You need to repair this watch. => This watch needs...", answer: "repairing" }, // Also accepts "to be repaired" in logic
      { id: 47, q: "I asked the plumber to install a new pipe. (GET) => I got...", answer: "the plumber to install a new pipe" },
      { id: 48, q: "Walking in the rain is familiar to her. => She is used...", answer: "to walking in the rain" },
      { id: 49, q: "We stopped so that we could have a cup of tea. => We stopped...", answer: "to have a cup of tea" },
      { id: 50, q: "\"I will help you with your homework,\" Peter said to me. => Peter promised...", answer: "to help me with my homework" }
    ]
  }
];

const ARCHETYPES = [
  { id: 'warrior', name: 'Warrior', icon: <Shield className="w-8 h-8" /> },
  { id: 'leader', name: 'Leader', icon: <Crown className="w-8 h-8" /> },
  { id: 'sage', name: 'Sage', icon: <BookOpen className="w-8 h-8" /> },
  { id: 'creator', name: 'Creator', icon: <Palette className="w-8 h-8" /> },
  { id: 'explorer', name: 'Explorer', icon: <Compass className="w-8 h-8" /> },
  { id: 'lover', name: 'Lover', icon: <Heart className="w-8 h-8" /> },
  { id: 'caregiver', name: 'Caregiver', icon: <HandHelping className="w-8 h-8" /> },
  { id: 'jester', name: 'Jester', icon: <Laugh className="w-8 h-8" /> },
];

export default function App() {
  const [state, setState] = useState<'WELCOME' | 'QUIZ' | 'COMPLETION'>('WELCOME');
  const [name, setName] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState<any>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  // --- FULLSCREEN LOCK ---
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && state === 'QUIZ') {
        alert("SECURITY ALERT: Bạn đã thoát chế độ tập trung. Bài làm bị hủy!");
        handleBackToHQ();
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [state]);

  const handleStart = async () => {
    if (!name.trim() || !selectedArchetype) {
      alert("Chiến binh cần danh tính và hệ nhân vật!");
      return;
    }
    try {
      if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      setState('QUIZ');
    } catch (err) { setState('QUIZ'); }
  };

  const handleBackToHQ = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setState('WELCOME');
    setUserAnswers({});
    setFinalScore(0);
  };

  const handleAnswerChange = (id: string, val: string) => {
    setUserAnswers(prev => ({ ...prev, [id]: val }));
  };

  const normalize = (s: string) => s.trim().toLowerCase().replace(/[.,!?;:]/g, "").replace(/\s+/g, " ");

  const calculateScore = () => {
    let score = 0;
    examData.forEach(part => {
      part.questions.forEach(q => {
        const u = userAnswers[q.id.toString()] || "";
        if (part.part === 1 || part.part === 2) {
          if (u.charAt(0).toUpperCase() === q.answer.toUpperCase() || (q.id === 12 && u === "D")) score++;
        } else {
          // Special cases for rewriting
          const userNorm = normalize(u);
          const ansNorm = normalize(q.answer);
          if (userNorm === ansNorm) {
            score++;
          } else if (q.id === 46 && (userNorm === "to be repaired" || userNorm === "repairing")) {
            score++;
          }
        }
      });
    });
    return score;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const score = calculateScore();
    setFinalScore(score);

    const message = `🎯 BÁO CÁO CHIẾN DỊCH TỔNG HỢP (50 CÂU)\n👤 Học viên: ${name}\n🎭 Archetype: ${selectedArchetype.name}\n📊 ĐIỂM SỐ: ${score}/50\n📈 Tỷ lệ: ${((score / 50) * 100).toFixed(1)}%`;

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
      });
      setState('COMPLETION');
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } catch (err) { console.error(err); setState('COMPLETION'); }
    finally { setIsSubmitting(false); }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-red-500/30 overflow-x-hidden">
      <AnimatePresence mode="wait">
        
        {state === 'WELCOME' && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center min-h-screen p-6 max-w-4xl mx-auto">
            <div className="bg-[#111111] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl text-center backdrop-blur-md w-full">
              <Zap className="w-16 h-16 text-emerald-500 mx-auto mb-6 animate-pulse" />
              <h1 className="text-4xl font-black tracking-tighter mb-2 uppercase italic text-white leading-none">Honor Class <span className="text-red-500">1A</span></h1>
              <p className="text-zinc-500 font-bold uppercase tracking-[0.2em] text-xs mb-10">BATTLEGROUND: 50 MIXED DRILLS</p>

              <div className="max-w-md mx-auto space-y-8 text-left">
                <div>
                  <label className="text-[10px] font-black uppercase text-zinc-500 ml-1">Warrior ID</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Nhập tên của em..." className="w-full bg-black border border-zinc-800 rounded-2xl px-6 py-4 mt-2 focus:border-red-600 outline-none transition-all font-bold text-red-400" />
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  {ARCHETYPES.map(a => (
                    <button key={a.id} onClick={() => setSelectedArchetype(a)} className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-center ${selectedArchetype?.id === a.id ? 'border-red-600 bg-red-600/10 shadow-lg shadow-red-600/20' : 'border-zinc-800'}`}>
                      <div className={selectedArchetype?.id === a.id ? 'text-red-500' : 'text-zinc-500'}>{a.icon}</div>
                    </button>
                  ))}
                </div>

                <button onClick={handleStart} className="w-full bg-red-600 hover:bg-red-500 py-5 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-red-900/20">Initialize Engagement</button>
              </div>
            </div>
          </motion.div>
        )}

        {state === 'QUIZ' && (
          <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-5xl mx-auto px-6 py-12">
            <div className="sticky top-4 z-50 bg-[#111111]/90 backdrop-blur-xl p-5 rounded-3xl border border-white/5 flex justify-between items-center mb-10 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-600/20">{selectedArchetype.icon}</div>
                <div>
                  <h2 className="text-lg font-black uppercase leading-none">{name}</h2>
                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Active Drills: 50 Questions</p>
                </div>
              </div>
              <div className="bg-black px-5 py-2 rounded-xl border border-zinc-800 flex items-center gap-2">
                <Zap size={14} className="text-red-500"/>
                <span className="font-mono text-red-500 font-black tracking-tighter">{Object.keys(userAnswers).length}/50</span>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="space-y-24 pb-40">
              {examData.map((section, sIdx) => (
                <section key={sIdx} className="space-y-10">
                  <div className="border-l-4 border-red-600 pl-6">
                    <h3 className="text-3xl font-black uppercase italic text-white leading-tight">{section.title}</h3>
                    <p className="text-zinc-500 text-sm mt-1 uppercase font-bold tracking-widest">{section.instruction}</p>
                  </div>

                  <div className="grid gap-6">
                    {section.questions.map((q) => (
                      <div key={q.id} className="bg-[#111111] p-8 rounded-3xl border border-white/5 group hover:border-red-500/30 transition-all shadow-xl">
                        <div className="flex gap-4 mb-6">
                            <span className="text-red-600 font-black text-xl">Q{q.id}.</span>
                            <p className="text-lg font-bold text-zinc-200 leading-relaxed">{q.q}</p>
                        </div>
                        
                        {section.part === 1 || section.part === 2 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q.options?.map(opt => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleAnswerChange(q.id.toString(), opt)}
                                className={`text-left p-4 rounded-xl text-xs transition-all border flex items-center gap-4 ${userAnswers[q.id.toString()] === opt ? 'bg-red-600 border-red-400 text-white shadow-lg' : 'bg-black/40 border-white/5 text-zinc-500 hover:border-red-500/50'}`}
                              >
                                <span className={`w-6 h-6 rounded flex items-center justify-center font-black ${userAnswers[q.id.toString()] === opt ? 'bg-white text-red-700' : 'bg-zinc-800 text-zinc-500'}`}>{opt.charAt(0)}</span>
                                <span className="font-medium tracking-wide">{opt.includes('.') ? opt.split('.')[1].trim() : opt}</span>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <input
                            type="text"
                            autoComplete="off"
                            value={userAnswers[q.id.toString()] || ''}
                            onChange={(e) => handleAnswerChange(q.id.toString(), e.target.value)}
                            placeholder="Gõ phần hoàn thiện câu..."
                            className="w-full bg-black border border-zinc-800 rounded-xl px-6 py-4 text-red-500 focus:border-red-600 outline-none transition-all font-mono font-bold"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              <div className="fixed bottom-0 left-0 right-0 p-8 bg-zinc-950/90 backdrop-blur-2xl border-t border-zinc-900 flex justify-center z-50">
                <button type="submit" disabled={isSubmitting} className="w-full max-w-md bg-red-600 hover:bg-red-500 disabled:bg-zinc-800 text-white font-black text-xl py-6 rounded-2xl shadow-2xl shadow-red-900/40 transition-all active:scale-95 uppercase tracking-widest flex items-center justify-center gap-3">
                  {isSubmitting ? <Loader2 className="animate-spin w-6 h-6" /> : <><Send size={20}/> Transmit Intelligence</>}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {state === 'COMPLETION' && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
             <Trophy size={80} className="text-yellow-500 mb-6 drop-shadow-[0_0_20px_rgba(234,179,8,0.3)]" />
             <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter">Engagement Complete</h2>
             <p className="text-zinc-500 mb-10 max-w-md mx-auto text-lg italic tracking-tight">Chiến báo đã được mã hóa và bắn về HQ của Thầy Trường.</p>
             
             <div className="bg-[#111111] border-4 border-red-500/30 rounded-[2.5rem] p-10 mb-12 w-full max-w-xl shadow-2xl">
                <div className="text-9xl font-black text-red-500 mb-2">{finalScore}<span className="text-zinc-700 text-4xl">/50</span></div>
                <div className="text-xs text-zinc-500 uppercase font-black tracking-[0.3em] border-t border-white/5 pt-6">Accuracy Rating</div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl text-left overflow-y-auto max-h-[30vh] custom-scrollbar pr-4 mb-8">
                {examData.flatMap(p => p.questions).map(q => {
                  let isCorrect = false;
                  const u = userAnswers[q.id.toString()] || "";
                  if (q.options) {
                    isCorrect = u.charAt(0).toUpperCase() === q.answer.toUpperCase() || (q.id === 12 && u === "D");
                  } else {
                    isCorrect = normalize(u) === normalize(q.answer) || (q.id === 46 && (normalize(u) === "to be repaired" || normalize(u) === "repairing"));
                  }
                  
                  return (
                    <div key={q.id} className="bg-black/40 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-zinc-600 uppercase">Task {q.id}</span>
                        <span className="text-zinc-400 text-[10px] line-clamp-1">{q.q}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className={`font-black text-xs ${isCorrect ? 'text-emerald-500' : 'text-red-500'}`}>
                          {isCorrect ? 'PASSED ✅' : 'FAILED ❌'}
                        </span>
                        {!isCorrect && <p className="text-[8px] text-zinc-600 font-bold uppercase mt-1">Ans: {q.answer}</p>}
                      </div>
                    </div>
                  )
                })}
             </div>

             <button onClick={handleBackToHQ} className="text-zinc-500 hover:text-white font-bold uppercase tracking-widest underline underline-offset-8 transition-all hover:scale-110">Return to HQ</button>
          </motion.div>
        )}

      </AnimatePresence>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #222; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #333; }
      `}</style>
    </div>
  );
}
