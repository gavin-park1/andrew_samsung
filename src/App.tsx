/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from "react";
import { motion } from "motion/react";
import { 
  ShieldAlert, 
  TrendingDown, 
  Scale, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  TrendingUp,
  ShieldCheck,
  RotateCw,
  FileText,
  BarChart3,
  Gavel,
  Check,
  Target,
  Users,
  Quote,
  CloudOff,
  CornerUpRight,
  ChevronRight,
  Menu,
  Printer,
  Download,
  Info,
  BrainCircuit,
  ExternalLink
} from "lucide-react";

const SECTIONS = [
  { id: "title", label: "표지", title: "AI 기반 가치 복원 프로젝트" },
  { id: "summary", label: "Executive Summary", title: "왜 지금, 혁신적 솔루션이 필요한가" },
  { id: "why-us", label: "00. Why Us", title: "기존 3곳 분산 vs 채권도시 1곳 일원화" },
  { id: "market", label: "01. Market Analysis", title: "하락장의 필연성과 미수금 폭증" },
  { id: "problem", label: "02. Core Problem", title: "기존 방식의 회수 불가능성" },
  { id: "paradigm", label: "03. Paradigm Shift", title: "채권 처리 방식의 혁신" },
  { id: "samsung", label: "04. Samsung Specific", title: "자산관리 1위의 브랜드 리스크" },
  { id: "finance", label: "05. Financial Analysis", title: "재무적 영향 및 규모 추정" },
  { id: "limits", label: "06. Channel Analysis", title: "기존 채널의 구조적 한계" },
  { id: "logic", label: "07. Solution Logic", title: "왜 법적 조치인가?" },
  { id: "overview", label: "07-1. Service Overview", title: "ALL-IN-ONE 서비스 개요" },
  { id: "solution", label: "08. Solution Value", title: "당사 서비스의 핵심 가치" },
  { id: "partners", label: "09. Trust & Performance", title: "검증된 시장의 신뢰" },
  { id: "team", label: "10. Our Team", title: "혁신을 주도하는 전문가 그룹" },
  { id: "roadmap", label: "11. Internalization Roadmap", title: "회수 역량 내재화 로드맵" },
  { id: "closing", label: "결언", title: "완성된 리스크 관리" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("title");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element && element.offsetTop <= scrollPosition && element.offsetTop + element.offsetHeight > scrollPosition) {
          setActiveSection(section.id);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 40,
        behavior: "smooth"
      });
      setSidebarOpen(false);
    }
  };

  const PageWrapper = ({ children, id, className = "" }: { children: ReactNode, id: string, className?: string }) => (
    <section id={id} className={`min-h-screen py-20 flex flex-col justify-center border-b border-slate-200 print:min-h-0 print:py-0 ${className}`}>
      <motion.div
        className="print-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );

  return (
    <div className="flex bg-white font-sans text-slate-800 antialiased leading-relaxed">
      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#001A45] text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} border-r border-white/5 print:hidden`}>
        <div className="h-full flex flex-col p-8">
          <div className="mb-12 cursor-pointer" onClick={() => scrollTo("title")}>
            <div className="bg-brand-500 text-white w-fit px-3 py-1 font-black text-lg tracking-tighter mb-2">SOLUTION</div>
            <p className="text-[10px] tracking-[0.2em] text-white/30 uppercase">Risk Management Strategy</p>
          </div>
          
          <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={`w-full text-left px-4 py-2.5 rounded-sm text-xs transition-all flex items-center justify-between group ${activeSection === section.id ? "bg-white/5 text-brand-500 font-bold" : "text-white/40 hover:text-white"}`}
              >
                <span>{section.label}</span>
                <div className={`w-1.5 h-1.5 rounded-full bg-brand-500 transition-all ${activeSection === section.id ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-8 border-t border-white/5 text-[9px] text-white/20 uppercase tracking-[0.3em] leading-loose">
            Confidential 2026<br />
            Strategy for Samsung
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 min-w-0 transition-all duration-300 print:ml-0">
        {/* Mobile Header */}
        <header className="sticky top-0 z-40 lg:hidden bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 h-16 flex items-center justify-between print:hidden">
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-brand-900">
            <Menu size={24} />
          </button>
          <h1 className="text-sm font-bold truncate px-4 font-serif text-brand-950">삼성증권 미수금 회수 전략 제안서</h1>
          <div className="w-8" />
        </header>

        <div className="max-w-[1400px] print:max-w-none mx-auto px-4 sm:px-12 lg:px-16">
          
          {/* 1. TITLE PAGE (HERO STYLE) */}
          <PageWrapper id="title" className="dark-hero min-h-screen flex flex-col justify-center -mx-4 sm:-mx-12 lg:-mx-20 px-4 sm:px-12 lg:px-20 relative overflow-hidden py-0">
            <div className="absolute top-8 sm:top-12 left-4 sm:left-12 lg:left-20 right-4 sm:right-12 lg:right-20 flex justify-between items-start text-[9px] sm:text-[10px] tracking-[0.2em] font-bold text-white/40 uppercase">
              <div className="space-y-1">
                <p>대외비 (CONFIDENTIAL)</p>
                <p className="text-white/20">삼성 전략 2026</p>
              </div>
              <div className="text-right">
                <p className="text-white/60"></p>
                <p className="text-white/20">초격차 자산관리의 완성</p>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center mt-12">
              <div className="mb-10 flex flex-col items-center">
                <div className="flex items-center gap-2 text-brand-200 font-bold tracking-[0.3em] mb-4 text-sm uppercase">
                  <BrainCircuit size={20} />
                  <span>소액 미수채권 회수 법률솔루션</span>
                </div>
                <div className="w-12 h-[1px] bg-brand-200/40" />
              </div>
              
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans text-white mb-8 sm:mb-12 leading-[1.2] font-extrabold tracking-tighter text-balance">
                예정된 손실을<br />
                확정된 수익으로<br />
                <span className="text-brand-200 underline decoration-white/20 underline-offset-8">자산 가치의 복원</span>
              </h1>

              <div className="w-16 sm:w-20 h-[2px] bg-brand-200 mb-8 sm:mb-12" />

              <p className="text-lg sm:text-xl md:text-2xl text-white/60 leading-relaxed font-medium max-w-4xl text-pretty">
                당사는 AI 기반 법률 자동화 인프라를 통해 헐값에 매각되던 NPL 리스크를 증권사의 순이익으로 전환합니다.<br className="hidden sm:block" />
                국내 최대 B2B 리걸테크 엔진으로 소액 채권의 '업사이클링'을 실현합니다.
              </p>

              <div className="mt-10 sm:mt-16 bg-white/5 py-4 sm:py-6 px-6 sm:px-10 rounded-2xl border border-white/10 backdrop-blur-sm max-w-3xl">
                <p className="text-base sm:text-lg md:text-xl text-white/80 font-medium leading-relaxed italic tracking-tight">
                  "단순한 외부 위탁사가 아닌,<br />삼성증권의 자산가치를 높이는 <span className="text-brand-200 font-bold not-italic">전략적 엔진</span>이고 싶습니다."
                </p>
              </div>

              <div className="mt-10 sm:mt-12 flex flex-col items-center sm:items-start text-center sm:text-left gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-brand-200" />
                  <span className="text-brand-200 text-[10px] font-bold tracking-[0.2em] uppercase">Proposal for Action</span>
                </div>
                <p className="text-white text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-tight">
                  "100만원 미만 <span className="text-brand-200 underline decoration-brand-200/30 underline-offset-8">소액 미수채권 회수 테스트 기회</span>를 부탁드립니다.<br className="hidden md:block" /> 6개월 안에 신용정보사 대비 더 적은 비용, 높은 회수율, 민원 0건을 증명하겠습니다."
                </p>
              </div>

              <div className="mt-12 flex flex-col items-center gap-4">
                <div className="w-[1px] h-12 bg-white/10" />
                <div className="text-[10px] text-white/20 tracking-[0.5em] uppercase">Scroll to explore</div>
              </div>
            </div>
          </PageWrapper>

          {/* 2. EXECUTIVE SUMMARY (REF STYLE) */}
          <PageWrapper id="summary" className="bg-white">
            <div className="border-b border-slate-200 pb-8 mb-12 sm:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <h2 className="text-[10px] sm:text-sm font-bold text-brand-500 mb-2 uppercase tracking-wide">01. 요약 (EXECUTIVE SUMMARY)</h2>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-950 tracking-tight text-balance">프리미엄 가치를 지키는 리걸테크 솔루션</h3>
              </div>
              <p className="text-[10px] text-slate-400 font-medium italic">"브랜드의 품격을 유지하며, 숫자로 증명합니다."</p>
            </div>

            <div className="space-y-12">
              <div className="max-w-4xl">
                <div className="mb-12 p-8 bg-slate-50 rounded-3xl border-l-4 border-brand-500">
                  <p className="text-xl text-slate-700 leading-relaxed font-medium">
                    <span className="text-brand-950 font-bold">채권도시</span>는 서비스 론칭 1년만에, <span className="text-brand-500 font-bold text-2xl">8만 건</span> 이상의 소액 미수채권을 해결한 <span className="text-brand-950 font-bold">국내 최대 규모의 B2B 리걸테크 시스템</span>입니다.
                  </p>
                </div>
                <p className="text-2xl font-bold leading-relaxed text-brand-950 mb-12 text-pretty">
                  자산관리(WM) 1위 삼성증권의 위상은 하락장에서 고액 자산가 및 법인 미수금 리스크로 변모할 수 있습니다. <br />
                  <span className="text-brand-500">당사는 채권 처리 과정의 불투명성</span>을 혁신하여, 삼성만의 프리미엄 가치를 훼손하지 않는 전략적 회수 인프라를 제공합니다.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mt-12 sm:mt-24">
                  <div className="data-card">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">누적 처리 사건</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-6xl font-black tracking-tighter">8</span>
                      <span className="text-lg sm:text-xl font-bold text-slate-400">만 건</span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-4 sm:group text-slate-500 leading-relaxed truncate-3-lines">다수 개인 및 대기업의 신뢰, 압도적인 데이터 처리량으로 엔진의 <span className="text-brand-950 font-bold">안정성</span>을 입증했습니다.</p>
                  </div>
                  <div className="data-card">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">평균 회수율</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-6xl font-black tracking-tighter">79</span>
                      <span className="text-lg sm:text-xl font-bold text-slate-400">%</span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-4 sm:leading-relaxed truncate-3-lines">시장 평균 회수율을 압도적으로 상회하는 <span className="text-brand-950 font-bold">경이적인 성과</span>를 달성했습니다.</p>
                  </div>
                  <div className="data-card">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">민원율</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-6xl font-black tracking-tighter">0</span>
                      <span className="text-lg sm:text-xl font-bold text-slate-400 font-sans">%</span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-4 sm:leading-relaxed truncate-3-lines">금융위, 공정위, 금감원, 공익위 등 <span className="text-brand-950 font-bold">주요 민원 발생이 전무</span>하여 압도적인 안정성을 입증했습니다.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100">
                  <h3 className="font-bold text-xl mb-6 border-b border-slate-200 pb-3 flex items-center gap-2">
                    <ShieldAlert size={20} className="text-brand-500" /> ⚠ The Challenge
                  </h3>
                  <ul className="space-y-4 text-sm text-slate-600">
                    <li className="flex items-start gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-brand-500/10 flex items-center justify-center font-bold text-xs text-brand-500">1</span>
                      <span>하락장 시 소액 미수금 동시 다발 폭증 — 수만 건 동시 발생</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-brand-500/10 flex items-center justify-center font-bold text-xs text-brand-500">2</span>
                      <span>소액은 법조치 비용 &gt; 회수액 → 기존 방식으로 회수 불가</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-brand-500/10 flex items-center justify-center font-bold text-xs text-brand-500">3</span>
                      <span>신정사+법무사+법률사무소 3중 분산으로 비용 중복 · 소액 포기</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-[#001A45] p-10 rounded-3xl text-white relative overflow-hidden">
                  <h3 className="font-bold text-xl mb-6 border-b border-white/10 pb-3 flex items-center gap-2 relative z-10">
                    <Zap size={20} className="text-brand-200" /> ⚡ The Solution
                  </h3>
                  <ul className="space-y-4 text-sm text-slate-300 relative z-10">
                    <li className="flex items-start gap-4">
                      <CheckCircle2 className="shrink-0 text-brand-200 mt-0.5" size={18} />
                      <span className="font-medium text-white">3% 매각 대신 30% 직접 회수 — NPL에서 직접 수익으로</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <CheckCircle2 className="shrink-0 text-brand-200 mt-0.5" size={18} />
                      <span className="font-medium text-white">화해 → 지급명령 → 민사소송 1곳 일원화</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <CheckCircle2 className="shrink-0 text-brand-200 mt-0.5" size={18} />
                      <span className="font-medium text-white">신정사보다 낮은 단일 수수료 · 추가 비용 없음</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 3. WHY US */}
          <PageWrapper id="why-us">
            <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 00. Why Us
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brand-900 mb-6 sm:mb-8 font-bold text-balance">삼성증권의 브랜드 가치, <span className="text-brand-500 italic">채권도시 1곳으로 일원화</span></h3>
            <p className="text-base sm:text-lg text-slate-600 mb-10 sm:mb-14 max-w-2xl">
              프리미엄 고객 관리가 핵심인 삼성증권에 최적화된 리걸 인프라. 오직 삼성증권만이 당사의 통합 엔진을 통해 채권 관리의 '품격'과 '효율'을 동시에 확보할 수 있습니다.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-10 rounded-3xl border border-slate-100 bg-slate-50 relative">
                <div className="absolute -top-4 left-10 bg-slate-400 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest italic shadow-lg">기존 구조 | 3곳 분산</div>
                <div className="space-y-8 mt-6 opacity-60">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">STEP 1</span>
                    <h5 className="font-bold text-slate-900">신정사 위탁 (추심)</h5>
                    <p className="text-xs text-slate-500">전화·독촉 위주 · 법적 권한 없음 · 별도 수수료</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-2 relative">
                    <CornerUpRight size={16} className="absolute -top-4 left-1/2 -translate-x-1/2 rotate-90 text-slate-300" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">STEP 2</span>
                    <h5 className="font-bold text-slate-900">지급명령 신청 + 압류 (법무사)</h5>
                    <p className="text-xs text-slate-500 font-medium text-accent text-pretty">고액만 법적 절차 진행 · 소액은 신용정보사 위탁 상태로 방치되어 사실상 회수 실패</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-2 relative">
                    <CornerUpRight size={16} className="absolute -top-4 left-1/2 -translate-x-1/2 rotate-90 text-slate-300" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">STEP 3</span>
                    <h5 className="font-bold text-slate-900">이의 발생 → 민사소송 (법률사무소)</h5>
                    <p className="text-xs text-slate-500">세 번째 수수료 발생 · 소액 포기 불가피</p>
                  </div>
                </div>
                <div className="mt-10 pt-6 border-t border-slate-200 text-center text-slate-400 text-sm italic">
                  "회수 가능 채권이 프로세스 중간에 그냥 사라지는 구조"
                </div>
              </div>

              <div className="p-10 rounded-3xl border-2 border-brand-950 bg-white relative shadow-2xl">
                <div className="absolute -top-4 left-10 bg-brand-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest italic shadow-lg">채권도시 | 1곳 일원화</div>
                <div className="space-y-8 mt-6">
                  <div className="bg-brand-50 p-6 rounded-2xl shadow-sm border border-brand-100 flex flex-col gap-2">
                    <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">STEP 1</span>
                    <h5 className="font-bold text-brand-950">화해 (분납 유도)</h5>
                    <p className="text-xs text-slate-600">초개인화 소통 · 자발적 납부 · 민원 없음</p>
                  </div>
                  <div className="bg-brand-50 p-6 rounded-2xl shadow-sm border border-brand-100 flex flex-col gap-2 relative">
                    <CornerUpRight size={16} className="absolute -top-4 left-1/2 -translate-x-1/2 rotate-90 text-brand-200" />
                    <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">STEP 2</span>
                    <h5 className="font-bold text-brand-950">지급명령 신청 + 압류 (직접)</h5>
                    <p className="text-xs text-brand-700 font-bold underline decoration-brand-200 underline-offset-2">소액도 법조치 가능 → 기존 포기 채권 회수</p>
                  </div>
                  <div className="bg-brand-50 p-6 rounded-2xl shadow-sm border border-brand-100 flex flex-col gap-2 relative">
                    <CornerUpRight size={16} className="absolute -top-4 left-1/2 -translate-x-1/2 rotate-90 text-brand-200" />
                    <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">STEP 3</span>
                    <h5 className="font-bold text-brand-950">이의 발생 → 민사소송 (직접)</h5>
                    <p className="text-xs text-slate-600">변론 직접 대응 · 추가 비용 청구 없음</p>
                  </div>
                </div>
                <div className="mt-10 pt-6 border-t border-slate-100 text-center text-brand-950 text-sm font-bold italic">
                  "포기하고 3%에 팔 것인가, 끝까지 회수하여 30%를 남길 것인가?"
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 4. MARKET ANALYSIS */}
          <PageWrapper id="market">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
               <span className="w-8 h-[1px] bg-slate-200" /> 01. 삼성증권 자산관리 시장 분석
            </h2>
            <div className="prose prose-slate max-w-none">
              <h3 className="text-4xl font-sans text-brand-900 mb-10 leading-tight font-extrabold tracking-tight text-balance">프리미엄의 이면에 숨겨진 변동성</h3>
              <p className="text-xl text-slate-600 mb-12 font-medium text-pretty">
                삼성증권의 압도적인 자산관리 역량은 하락 현장 시기에 <span className="text-brand-500 font-bold">고액 미납 리스크의 농축</span>으로 나타납니다. 브랜드 가치를 훼손하지 않으면서도 자산을 지키는 정밀한 솔루션이 필수적입니다.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-brand-500 font-black text-2xl mb-2">01</div>
                  <h4 className="font-bold text-brand-950 mb-2 underline decoration-brand-500/20 underline-offset-4">레버리지 리스크의 임계점</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">신용융자, 미수거래, CFD 잔액의 지속적 팽창으로 잠재적 리스트의 한계치 도달</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-brand-500 font-black text-2xl mb-2">02</div>
                   <h4 className="font-bold text-brand-950 mb-2 underline decoration-brand-500/20 underline-offset-4">반대매매 도미노 현상</h4>
                   <p className="text-xs text-slate-500 leading-relaxed">지수 하락 시 담보가치 하락으로 인한 강제 처분 폭포수 현상 및 미수금 동시 확정</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                   <div className="text-brand-500 font-black text-2xl mb-2">03</div>
                   <h4 className="font-bold text-brand-950 mb-2 underline decoration-brand-500/20 underline-offset-4">개인 투자자 미수금 폭증</h4>
                   <p className="text-xs text-slate-500 leading-relaxed">리테일 참여 확대로 인해 발생하는 초소액·다량의 미납금 (기존 인적 관리의 한계)</p>
                </div>
              </div>

              <div className="bg-[#001A45] text-white p-10 rounded-3xl shadow-xl relative overflow-hidden border border-white/5">
                <BarChart3 className="absolute -right-10 -bottom-10 text-brand-200 opacity-10" size={150} />
                <h4 className="text-brand-200 font-bold uppercase tracking-widest text-[10px] mb-4 text-pretty">Strategic Insight: 관리 효율의 불균형</h4>
                <p className="text-xl sm:text-2xl font-bold leading-relaxed tracking-tight text-pretty">
                  "수적으로 <span className="text-brand-200 underline decoration-white/20 underline-offset-4">80%를 차지하는 초소액 미수금</span>이, 수동 처리 과정의 비용(인건비·행정비) 부담 때문에 <span className="text-brand-200">전체 리스크 관리 리소스의 90%를 소모</span>하게 됩니다."
                </p>
                <p className="text-xs text-white/40 mt-6 font-light">
                  * 건당 회수 실익이 낮은 소액 채권일수록 아이러니하게도 가장 많은 관리 비용을 발생시키는 병목 지점이 됩니다.
                </p>
              </div>
            </div>
          </PageWrapper>

          {/* 5. THE CORE PROBLEM */}
          <PageWrapper id="problem">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 02. 핵심 문제 정의
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-8 font-extrabold tracking-tight text-balance">소액 미수금,<br />기존 방식으로는 회수가 불가능합니다</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 relative group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-brand-950 group-hover:text-white transition-all">
                  <CloudOff size={24} />
                </div>
                <h4 className="text-xl font-bold mb-4 text-brand-950">1. 신정사 추심 — 말로는 안 됩니다</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-light">
                  신정사는 전화·독촉 위주입니다. 자산이 증발하고 법적으로 저항하는 증권 채무자에게는 효과가 없습니다. 골든타임을 놓치면 자산 이동이 시작됩니다.
                </p>
              </div>

              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 relative group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-brand-950 group-hover:text-white transition-all">
                  <XCircle size={24} />
                </div>
                <h4 className="text-xl font-bold mb-4 text-brand-950">2. 비용 &gt; 회수액 — 포기하는 구조</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-light">
                  지급명령 전담 법무사 위탁 비용이 발생합니다. 소액 채권은 이 비용이 회수액을 초과하여 법조치 자체가 불가능하며, 결국 대손처리 후 포기됩니다.
                </p>
              </div>

              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 relative group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-brand-950 group-hover:text-white transition-all">
                  <TrendingDown size={24} />
                </div>
                <h4 className="text-xl font-bold mb-4 text-brand-950">3. 이의 발생 시 — 비용 폭탄</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-light">
                  채무자가 이의를 신청하면 법률사무소를 별도 선임해야 합니다. 신정사 + 법무사 + 법률사무소 3중 비용으로 회수 가능 채권이 그냥 사라집니다.
                </p>
              </div>
            </div>

            <div className="bg-accent/5 p-8 rounded-2xl border-l-4 border-accent">
              <p className="text-accent font-bold text-lg italic leading-relaxed">
                "이 구조적인 한계는 결국 자산관리 1위 삼성증권이 하락장마다 <span className="underline decoration-accent/30 underline-offset-4">액면가의 3% 수준으로 NPL 매각</span>을 통해 거액의 손실을 확정하게 만듭니다. 우리는 이 '관행적 손실'에 의문을 던집니다."
              </p>
            </div>
          </PageWrapper>

          {/* 6. PARADIGM SHIFT */}
          <PageWrapper id="paradigm" className="bg-white">
            <div className="border-b border-slate-200 pb-8 mb-12 sm:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <h2 className="text-[10px] sm:text-sm font-bold text-brand-500 mb-2 tracking-wide text-pretty lowercase">03. 리테일 채권 관리의 새로운 표준</h2>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-950 tracking-tight text-balance">채권 처리 방식의 혁신</h3>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-tight italic">"헐값 매각(NPL)에서 기술적 직접 회수로"</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
              <div className="lg:col-span-8">
                <div className="overflow-x-auto rounded-[20px] sm:rounded-[32px] border border-slate-200 shadow-xl bg-white custom-scrollbar">
                  <table className="w-full text-left border-collapse min-w-[600px] sm:min-w-0">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="p-6 text-sm font-extrabold text-slate-400 uppercase tracking-widest w-1/4">구분</th>
                        <th className="p-6 text-sm font-extrabold text-slate-500 uppercase tracking-widest w-3/8">기존 방식 (대부업체 매각)</th>
                        <th className="p-6 text-sm font-extrabold text-brand-600 uppercase tracking-widest w-3/8 bg-brand-50/50">당사 솔루션</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="p-6 font-bold text-slate-500 bg-slate-50/50">재무적 효과</td>
                        <td className="p-6 text-slate-400 text-sm">손실 확정 (액면가 1~5% 매각)</td>
                        <td className="p-6 text-brand-950 text-sm font-bold bg-brand-50/30">이익 환입 (회수금 전액 증권사 귀속)</td>
                      </tr>
                      <tr>
                        <td className="p-6 font-bold text-slate-500 bg-slate-50/50">회수 기대값</td>
                        <td className="p-6 text-slate-400 text-sm">매우 낮음 (고정 매각가)</td>
                        <td className="p-6 text-brand-950 text-sm font-bold bg-brand-50/30">월등히 높음 (법적 강제력 직접 회수)</td>
                      </tr>
                      <tr>
                        <td className="p-6 font-bold text-slate-500 bg-slate-50/50">고객 관계</td>
                        <td className="p-6 text-slate-400 text-sm">관계 단절 (대부업체의 가혹 추심)</td>
                        <td className="p-6 text-brand-950 text-sm font-bold bg-brand-50/30">관계 유지 (합리적 법적 절차 및 화해 유도)</td>
                      </tr>
                      <tr>
                        <td className="p-6 font-bold text-slate-500 bg-slate-50/50">민원 리스크</td>
                        <td className="p-6 text-slate-400 text-sm">매우 높음 (추심 과정의 불만)</td>
                        <td className="p-6 text-brand-950 text-sm font-bold bg-brand-50/30">매우 낮음 (투명한 법적 절차 기반 대응)</td>
                      </tr>
                      <tr>
                        <td className="p-6 font-bold text-slate-500 bg-slate-50/50">브랜드 가치</td>
                        <td className="p-6 text-slate-400 text-sm">"고객 채권을 팔아넘기는 회사"</td>
                        <td className="p-6 text-brand-600 text-sm font-black bg-brand-50/30">"원칙에 충실한 리스크 관리 전문 회사"</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-12 p-10 bg-slate-900 rounded-[32px] relative overflow-hidden">
                  <Quote className="absolute -right-4 -bottom-4 text-white opacity-5" size={120} />
                  <p className="text-xl font-bold text-white leading-relaxed italic text-center relative z-10 text-pretty">
                    "증권사의 기존 소액 채권 처리 방식은 <span className="text-slate-500 line-through">자산 가치의 포기</span>에 가까웠습니다. <br />
                    당사는 이를 <span className="text-brand-500 font-extrabold underline decoration-white/20 underline-offset-8">자산 가치의 복원</span>으로 전환합니다."
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="p-8 bg-slate-50 border border-slate-100 rounded-[32px] relative overflow-hidden group hover:border-brand-500 transition-all shadow-sm">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-brand-900 group-hover:bg-brand-950 group-hover:text-white transition-all">
                    <TrendingUp size={24} />
                  </div>
                  <h4 className="text-brand-950 font-black text-lg mb-4 italic">"3%에 팔 것인가,<br />30%를 회수할 것인가?"</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">
                    대부업체에 헐값으로 넘겨 손실을 확정 짓던 관행을 버리고, 리걸테크를 통해 증권사의 순이익으로 돌려받으십시오.
                  </p>
                </div>

                <div className="p-8 bg-slate-50 border border-slate-100 rounded-[32px] relative overflow-hidden group hover:border-brand-500 transition-all shadow-sm">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-brand-900 group-hover:bg-brand-950 group-hover:text-white transition-all">
                    <ShieldCheck size={24} />
                  </div>
                  <h4 className="text-brand-950 font-black text-lg mb-4 italic">"민원 없는 회수,<br />품격 있는 리스크 관리"</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">
                    추심원의 전화 독촉이 아니라 '법원의 결정문'으로 말함으로써, 감정적 소모와 브랜드 가치 훼손을 차단합니다.
                  </p>
                </div>

                <div className="p-8 bg-slate-50 border border-slate-100 rounded-[32px] relative overflow-hidden group hover:border-brand-500 transition-all shadow-sm">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6 text-brand-900 group-hover:bg-brand-950 group-hover:text-white transition-all">
                    <RotateCw size={24} />
                  </div>
                  <h4 className="text-brand-950 font-black text-lg mb-4 italic">"소액 채권의<br />'업사이클링(Up-cycling)'"</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">
                    버려지던(상각되던) 채권을 기술로 정제하여 가치 있는 현금 흐름으로 되살리는 연금술입니다.
                  </p>
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 6. SAMSUNG SPECIFIC ANALYSIS */}
          <PageWrapper id="samsung">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 04. 증권사 특화 분석
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-sans text-brand-950 mb-6 sm:mb-8 font-extrabold tracking-tight text-balance">삼성증권이 채권도시에 주목해야 할 이유 —<br className="hidden sm:block" />품격 있는 리스크 관리의 필요성</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
              <div className="space-y-6">
                <div className="bg-brand-950 text-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-xl">
                  <h4 className="text-lg sm:text-xl font-bold mb-4 flex items-center gap-2 text-brand-500">
                    <Users size={18} sm:size={20} /> 자산관리 마켓쉐어 1위
                  </h4>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    국내 최고의 자산관리(WM) 역량을 보유한 삼성증권은 하락장 발생 시 고액 자산가 및 법인 고객의 미수 리스크에 직면할 수 있습니다. 당사의 고도화된 엔진은 삼성의 품격 있는 대응을 유지하며 효율적인 회수를 보장합니다.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-slate-100">
                  <h4 className="text-lg sm:text-xl font-bold mb-4 text-brand-950 flex items-center gap-2">
                    <Scale size={18} sm:size={20} className="text-brand-900" /> 회수 우선순위의 선점
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                    시장 하락기에는 다수의 금융 연체가 동시다발적으로 발생합니다. 채무자는 본인의 한정된 유동성 내에서 <span className="text-brand-950 font-bold">"가장 명확한 법적 시그널"</span>을 보낸 곳부터 변제합니다. 전화 추심이 '미울 수 있는 독촉'으로 치부될 때, 당사의 자동화된 법적 절차는 삼성증권의 채권을 채무자의 변제 순위 최상단으로 이동시킵니다.
                  </p>
                </div>
              </div>
              
              <div className="bg-slate-900 rounded-2xl sm:rounded-3xl p-8 sm:p-10 flex flex-col justify-center items-center text-center relative overflow-hidden min-h-[250px] sm:min-h-0">
                <Target size={120} className="absolute -right-8 -bottom-8 sm:-right-20 sm:-bottom-20 text-white opacity-5" />
                <Quote className="text-brand-500 mb-6 scale-75 sm:scale-100" size={48} />
                <p className="text-white text-xl sm:text-2xl font-bold leading-relaxed mb-6 tracking-tight">
                  "집행의 자동화 없이는 리스크 관리가 불가능한 구조입니다."
                </p>
                <div className="w-12 h-1 bg-brand-500" />
              </div>
            </div>
          </PageWrapper>

          {/* 7. FINANCIAL IMPACT */}
          <PageWrapper id="finance">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 05. 재무적 임팩트 분석
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-8 font-extrabold tracking-tight text-balance">삼성증권 회수 가치 재정의 및 재무 임팩트</h3>
            
            <div className="grid md:grid-cols-2 gap-10 mb-12">
              <div className="bg-slate-900 text-white p-12 rounded-[2rem] relative overflow-hidden shadow-2xl">
                <BarChart3 className="absolute -right-8 -bottom-8 opacity-10" size={240} />
                <div className="relative z-10">
                  <p className="text-slate-400 text-sm font-bold tracking-[0.2em] uppercase mb-6">Samsung Risk Exposure (HNW 추정)</p>
                  <h4 className="text-5xl font-sans mb-3 font-extrabold tracking-tighter">1,500억 ~ 4,000억+</h4>
                  <p className="text-slate-400 text-lg">하락장 시 고액·법인 노출 추정 규모</p>
                  <div className="mt-8 pt-8 border-t border-white/10 space-y-2">
                    <p className="text-xs text-slate-500">* WM 예탁 자산 및 신용 공여 규모 기반 추산</p>
                    <p className="text-xs text-slate-500">* 변동성 가속화 시 대형 미수금 발생 리스크 참조</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-5 justify-center">
                <div className="bg-white p-8 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-12 bg-accent rounded-full" />
                    <span className="font-bold text-lg">회수율 저하 리스크</span>
                  </div>
                  <span className="text-accent font-bold px-4 py-1.5 bg-accent/10 rounded-full text-xs">CRITICAL</span>
                </div>
                <div className="bg-white p-8 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-12 bg-brand-900 rounded-full" />
                    <span className="font-bold text-lg">대손충당금 적립 부담</span>
                  </div>
                  <span className="text-brand-900 font-bold px-4 py-1.5 bg-brand-900/10 rounded-full text-xs">WARNING</span>
                </div>
                <div className="bg-white p-8 rounded-2xl flex items-center justify-between border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-12 bg-brand-900 rounded-full" />
                    <span className="font-bold text-lg">ROE 수익 지표 타격</span>
                  </div>
                  <span className="text-brand-900 font-bold px-4 py-1.5 bg-brand-900/10 rounded-full text-xs">MEASURE</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-10 rounded-3xl italic text-slate-600 font-light border-l-4 border-slate-200 text-lg leading-relaxed shadow-inner">
              "삼성증권은 업계 최고의 신뢰를 바탕으로 고액 자산을 관리합니다. 하지만 하락장에서 발생하는 예기치 못한 미수 채권은 브랜드의 평판 관리와 실질적 수익 모두에 정교한 대응을 요구합니다. 당사의 솔루션은 삼성의 품격을 지키며 자산을 회수합니다."
            </div>
          </PageWrapper>

          {/* 8. CHANNEL ANALYSIS */}
          <PageWrapper id="limits">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 06. 기존 매각 방식의 한계
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-8 font-extrabold tracking-tight text-balance">기존 채널의 구조적 한계</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-white border border-slate-100 p-10 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                  <h4 className="text-2xl font-bold text-brand-950">법률사무소 / 법무사</h4>
                  <XCircle className="text-slate-300" size={28} />
                </div>
                <div className="inline-block px-3 py-1 bg-accent/10 rounded-full text-[10px] font-bold text-accent uppercase tracking-widest mb-6">High Barrier</div>
                <div className="space-y-6 text-base text-slate-600">
                  <div className="flex gap-5">
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-400">1</span>
                    <p><span className="font-bold text-slate-900">선불 착수비 부담:</span> 건당 비용으로 소액 채권 처리 불가</p>
                  </div>
                  <div className="flex gap-5">
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-400">2</span>
                    <p><span className="font-bold text-slate-900">대량 처리 한계:</span> 수만 건 동시 처리 불가능</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-100 p-10 rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                  <h4 className="text-2xl font-bold text-brand-950">신용정보회사</h4>
                  <CheckCircle2 className="text-slate-300" size={28} />
                </div>
                <div className="inline-block px-3 py-1 bg-accent/10 rounded-full text-[10px] font-bold text-accent uppercase tracking-widest mb-6">Low Efficiency</div>
                <div className="space-y-6 text-base text-slate-600">
                  <div className="flex gap-5">
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-400">1</span>
                    <p><span className="font-bold text-slate-900">말(Talk)로만 회수:</span> 골든타임을 놓치고 자산 이동 방치</p>
                  </div>
                  <div className="flex gap-5">
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-400">2</span>
                    <p><span className="font-bold text-slate-900">비용 효율 저하:</span> 집행 역량 없이 수수료만 높은 구조</p>
                  </div>
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 9. SOLUTION LOGIC */}
          <PageWrapper id="logic">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 07. 해결 논리 (Solution Logic)
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-8 font-extrabold tracking-tight text-balance">왜 법적 조치인가?<br />속도와 강제력 — 유일한 해법</h3>
            
            <div className="bg-brand-950 text-white p-14 rounded-[3rem] relative overflow-hidden shadow-2xl">
              <Quote size={200} className="absolute -right-20 -top-20 text-white opacity-5" />
              <div className="relative z-10">
                <blockquote className="text-2xl font-sans leading-relaxed mb-10 text-slate-300 italic font-medium">
                  "신정사는 '말(Talk)'로 회수하는 곳입니다. 하지만 자산이 증발하고 저항이 강한 증권 채권에는 말이 통하지 않습니다. 미수 발생 즉시 가압류를 실행하는 법적 조치만이 채권자의 상환 재원을 보전할 수 있습니다."
                </blockquote>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="p-8 bg-white/5 rounded-2xl border border-white/10">
                    <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
                      <Zap size={24} className="text-brand-200" /> 속도와 강제력
                    </h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      미수 발생 즉시 타 계좌와 부동산에 가압류를 실행하는 법적 조치가 상환 재원을 보전하는 유일한 길입니다. 당사는 이것을 자동화로 소액에도 적용합니다.
                    </p>
                  </div>
                  <div className="p-8 bg-brand-500/10 rounded-2xl border border-brand-500/20">
                    <h4 className="text-xl font-bold mb-4 text-brand-200">핵심 결론: 자산의 업사이클링</h4>
                    <p className="text-slate-200 text-sm leading-relaxed font-bold">
                      소액 채권은 더 이상 '포기할 쓰레기'가 아니라 '정제할 원석'입니다. 당사의 자동화 집행 인프라는 삼성증권의 대손 비용을 영업이익으로 전환하는 가장 강력한 재무 도구입니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 10. SERVICE OVERVIEW */}
          <PageWrapper id="overview">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 08. 서비스 개요
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-8 font-extrabold tracking-tight text-balance">회수·소송·집행을 한 곳에서,<br />ALL-IN-ONE 서비스</h3>
            
            <p className="text-lg text-slate-600 mb-10 max-w-3xl text-pretty">
              당사 법률 인프라는 2025년부터 B2B 고객사를 위한 채권관리 원스톱 서비스를 제공합니다. 대규모 데이터 수집·가공부터 초개인화 전략 수립, 회수·소송·강제집행까지 일원화된 인프라를 제공합니다.
            </p>

            <div className="relative p-12 bg-slate-50 rounded-[3rem] border border-slate-100 overflow-hidden">
              <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-brand-950">
                    <FileText size={40} />
                  </div>
                  <div className="text-center">
                    <p className="font-bold">데이터 수집·가공</p>
                    <p className="text-xs text-slate-400">대규모 INPUT</p>
                  </div>
                </div>

                <ArrowRight className="hidden md:block text-slate-300" size={32} />

                <div className="flex flex-col items-center gap-4">
                   <div className="w-32 h-32 bg-brand-950 text-white rounded-[2rem] shadow-2xl flex items-center justify-center flex-col gap-2">
                      <Zap size={32} className="text-brand-200" />
                      <p className="font-black text-[10px] tracking-tighter uppercase whitespace-nowrap">Integrated Engine</p>
                   </div>
                   <div className="text-center">
                    <p className="font-bold">전략수립 & AI 훈련</p>
                    <p className="text-xs text-slate-400">특성 분석 및 가공</p>
                  </div>
                </div>

                <ArrowRight className="hidden md:block text-slate-300" size={32} />

                <div className="flex flex-col items-center gap-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center text-white"><Scale size={18} /></div>
                    <div className="w-10 h-10 bg-brand-900 rounded-lg flex items-center justify-center text-white"><CheckCircle2 size={18} /></div>
                    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white"><Gavel size={18} /></div>
                    <div className="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center text-white"><Target size={18} /></div>
                  </div>
                  <div className="text-center">
                    <p className="font-bold">회수·소송·집행</p>
                    <p className="text-xs text-slate-400">완성된 OUTPUT</p>
                  </div>
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 11. SOLUTION VALUE */}
          <PageWrapper id="solution">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 09. 솔루션 핵심 가치
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-14 font-extrabold tracking-tight text-balance">기존 방식 대비<br />핵심 경쟁 우위</h3>
            
            <div className="overflow-hidden border border-slate-200 rounded-[2rem] shadow-2xl mb-10">
              <div className="overflow-x-auto">
                <table className="w-full text-base">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-8 text-left font-bold text-slate-400 uppercase tracking-widest text-xs">비교 분석 지표</th>
                      <th className="p-8 text-center text-slate-600 font-bold">법률사무소</th>
                      <th className="p-8 text-center text-slate-600 font-bold">신용정보사</th>
                      <th className="p-8 text-center bg-brand-950 text-white font-bold relative h-full">
                        채권도시
                        <div className="absolute top-0 right-0 p-2 bg-brand-500 text-[8px] font-black uppercase text-white rounded-bl-lg tracking-tighter shadow-sm animate-pulse">SELECTED</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white text-center">
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-8 font-bold bg-slate-50/30 text-slate-900 text-left">초기 투자 비용</td>
                      <td className="p-8 text-slate-400">착수비 다수 발생</td>
                      <td className="p-8 text-slate-400">부담 가능성 있음</td>
                      <td className="p-8 font-black text-brand-950 bg-brand-900/5 text-lg italic tracking-tight underline decoration-brand-900/20 underline-offset-4">0원 (No-Risk)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-8 font-bold bg-slate-50/30 text-slate-900 text-left">회수 기전</td>
                      <td className="p-8 text-slate-400">수동적 소송 위주</td>
                      <td className="p-8 text-slate-400">단순 유선 독촉</td>
                      <td className="p-8 font-black text-brand-950 bg-brand-900/5 text-lg italic">초개인화 화해, 가압류 및 집행</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-8 font-bold bg-slate-50/30 text-slate-900 text-left">최종 수수료율</td>
                      <td className="p-8 text-slate-400">상대적 낮음</td>
                      <td className="p-8 text-accent font-black text-lg underline decoration-accent/20">매우 높음</td>
                      <td className="p-8 font-black text-brand-950 bg-brand-900/5 italic decoration-brand-900 underline-offset-4 underline decoration-2">신정사 대비 저렴</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-8 font-bold bg-slate-50/30 text-slate-900 text-left italic underline decoration-slate-200 decoration-1 underline-offset-4">회수 기대치</td>
                      <td className="p-8 text-slate-500">보통(Passive)</td>
                      <td className="p-8 text-slate-500">낮음(Inef)</td>
                      <td className="p-8 font-black text-accent bg-brand-900/5 text-2xl tracking-tighter shadow-inner">최상(SPEED)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 text-center text-pretty">
              <div className="p-10 rounded-[2rem] border border-slate-100 bg-white flex flex-col items-center gap-5 hover:border-brand-950 transition-all shadow-sm">
                <CheckCircle2 size={32} className="text-brand-900" />
                <div>
                  <h5 className="font-bold text-lg mb-1">No-Risk 비용 구조</h5>
                  <p className="text-xs text-slate-400">착수비/관리비 0원, 오직 성과로만 증명</p>
                </div>
              </div>
              <div className="p-10 rounded-[2rem] bg-brand-950 text-white shadow-2xl flex flex-col items-center gap-5 scale-105 relative z-10 border-4 border-brand-500/20">
                <BrainCircuit size={32} className="text-brand-500" />
                <div>
                  <h5 className="font-bold text-lg mb-1 text-white">AI 자동 집행 엔진</h5>
                  <p className="text-xs text-slate-400">수만 건을 동시에 처리하는 기술적 압도성</p>
                </div>
              </div>
              <div className="p-10 rounded-[2rem] border border-slate-100 bg-white flex flex-col items-center gap-5 hover:border-brand-950 transition-all shadow-sm">
                <TrendingUp size={32} className="text-brand-900" />
                <div>
                  <h5 className="font-bold text-lg mb-1">재무적 가치 복원</h5>
                  <p className="text-xs text-slate-400">헐값 매각 대신 10배 이상의 회수 업사이드</p>
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 12. TRUST & PERFORMANCE */}
          <PageWrapper id="partners">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 10. 국내 선두 기업의 선택
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-10 font-extrabold tracking-tight text-balance">이미 검증된 시장의 신뢰</h3>
            
            <div className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100 mb-10 relative overflow-hidden">
              <Quote className="absolute top-10 right-10 text-brand-950/5" size={120} />
              <div className="relative z-10">
                <p className="text-2xl font-sans text-brand-950 leading-relaxed mb-8 font-bold tracking-tight">
                  "당사는 2025년 론칭 이후, <span className="text-brand-500 font-bold">단 1년 만에</span> 대형 에너지사부터 가전 렌탈 1위 기업까지, 소액 미수채권이 반복적으로 발생하는 각 산업분야의 선두 기업들이 선택한 소액 채권회수 파트너입니다."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-0.5 bg-brand-500" />
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Industry Leaders</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-10 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all">
                <div className="mb-6 h-12 flex items-center">
                  <span className="text-2xl font-black text-brand-950 tracking-tighter">삼천리</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">국내 1위 도시가스사. 방대한 고객 채널의 미납 연체금 문제를 자동화된 법적 집행으로 해결 중입니다.</p>
              </div>

              <div className="p-10 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all">
                <div className="mb-6 h-12 flex items-center">
                  <span className="text-2xl font-black text-brand-950 tracking-tighter">SK intellix</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">가전 렌탈 브랜드. 구독 모델에서 발생하는 소액 다량 연체 채권을 체계적으로 관리합니다.</p>
              </div>

              <div className="p-10 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all">
                <div className="mb-6 h-12 flex items-center">
                  <span className="text-2xl font-black text-brand-950 tracking-tighter">CNCITY 에너지</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">독보적 시장 점유율 기반의 미납 리스크를 기술 중심 회수 엔진으로 최소화하고 있습니다.</p>
              </div>

              <div className="p-10 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all">
                <div className="mb-6 h-12 flex items-center">
                  <span className="text-2xl font-black text-brand-950 tracking-tighter">캐리어에어컨</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">글로벌 스탠다드 브랜드 신뢰도를 유지하며 미납 채권 회수 효율을 극대화하고 있습니다.</p>
              </div>
            </div>
          </PageWrapper>

          {/* 13. TEAM & EXPERTISE */}
          <PageWrapper id="team">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 11. 주요 파트너 및 전문가
            </h2>
            <h3 className="text-4xl font-sans text-brand-950 mb-14 font-extrabold tracking-tight text-balance">혁신에 도전하는 압도적 인적 자산</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
              {/* Leaders */}
              <div className="p-5 bg-brand-950 text-white rounded-3xl shadow-xl flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold">조상민</h5>
                  <p className="text-[10px] text-brand-400 uppercase font-bold">CEO / CTO</p>
                </div>
                <p className="text-[10px] text-slate-400 mt-3 font-light leading-tight">서울대 전기공학부<br />전 코인원 CTO · 네이버</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">배준수</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">사업총괄</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">현대차그룹 · SK그룹<br />스타트업 창업 및 엑싯(Exit)</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">양화승</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">CBO</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">서울대 · 행정고시(서기관)<br />모빌리티 스타트업 CBO</p>
              </div>

              <div className="p-5 bg-brand-950 text-white rounded-3xl shadow-xl flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold">김용</h5>
                  <p className="text-[10px] text-brand-400 uppercase font-bold">CTO</p>
                </div>
                <p className="text-[10px] text-slate-400 mt-3 font-light leading-tight">포항공대 · LINE · KT<br />15년+ 엔지니어십</p>
              </div>

              {/* Lawyers */}
              <div className="p-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">조근호</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">대표 변호사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">전 고등검찰청 검사장<br />법무연수원장 · 민정수석실</p>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">황인규</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">대표 변호사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">전 검찰청 부천지청장<br />의정부지검 차장</p>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">노성건</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">변호사 / 회계사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">대형로펌 M&A · 법무관<br />법무법인(유) 율촌</p>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">김유라</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">변호사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">대형로펌 · 가상자산 전문<br />법무법인(유) 태평양</p>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">박호동</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">변호사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">대기업 법률자문<br />SKC 주식회사 사내변호사</p>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">박혜정</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">변호사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">취약계층 법률구조<br />법무법인 윤중 · 법률홈닥터</p>
              </div>

              <div className="p-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">정대영</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">변호사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">민사법/행정법 전문<br />국정원 경력</p>
              </div>

              {/* Experts & Engineers */}
              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">하선익</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Growth Head</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">고려대 통계학과<br />이베이 · 삼성전자</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">최기환</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Product Lead</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">카카오엔터프라이즈<br />프로젝트 플루토</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">이윤재</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">PM / 회계사</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">고려대 경영학과<br />회계사 전문성 기반 PM</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">박기정</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">SWE / 로스쿨</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">카네기멜론 컴퓨터공학<br />경북대 로스쿨</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">주영민</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">AI Engineer / Ph.D</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">KAIST 수리과학<br />USC Ph.D · 데이터 사이언티스트</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">박대헌</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">AI 엔지니어 / DS</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">고려대 수학과<br />스윙 DS</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">신유진</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">AI 기획</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">숙명여대<br />데이터사이언스 전공</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">이현정</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">AI 서비스 기획</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">민사고 · Vanderbilt Univ<br />Global AI 서비스 전문가</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">강준헌</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Marketing</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">용인외고 · 연세대 경영<br />오리온 마케팅</p>
              </div>

              <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col justify-between">
                <div>
                  <h5 className="text-base font-bold text-brand-950">제시카 민</h5>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">People & Culture</p>
                </div>
                <p className="text-[10px] text-slate-500 mt-3 font-light leading-tight">숙명여대 경영학과<br />조직 문화 및 HR 전문가</p>
              </div>
            </div>

            <div className="bg-brand-950 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
              <Users className="absolute -right-10 -top-10 text-white opacity-5" size={150} />
              <div className="relative z-10">
                <h4 className="text-2xl font-sans mb-6 font-extrabold tracking-tight text-balance">
                  각 분야의 파편화된 전문성을 하나로 묶어<br className="hidden sm:block" />
                  세상에 없던 혁신을 만드는 집단입니다.
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed font-light max-w-2xl text-pretty">
                  전직 검사장부터 시니어 엔지니어, 대기업 출신 전략가까지. 
                  모인 이유는 단 하나입니다. 부실채권 시장의 비효율을 걷어내고 
                  기술과 법률의 완벽한 결합으로 금융의 마지막 퍼즐을 맞추는 것입니다.
                </p>
              </div>
            </div>
          </PageWrapper>

          {/* 14. INTERNALIZATION ROADMAP */}
          <PageWrapper id="roadmap">
            <h2 className="text-xs tracking-[0.3em] font-bold text-slate-400 mb-6 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-slate-200" /> 12. 단계적 내재화 로드맵
            </h2>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-sans text-brand-950 mb-6 sm:mb-8 font-extrabold tracking-tight text-balance">회수 역량 내재화 로드맵</h3>
            
            <div className="prose prose-slate max-w-none mb-10 sm:mb-16">
              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-light text-pretty">
                증권사 리스크 관리의 궁극적 지점은 <span className="text-brand-950 font-bold underline decoration-brand-500 underline-offset-4">회수 역량의 완전한 내재화</span>입니다. 당사는 단순 외주를 넘어 귀사의 자생력을 갖추기 위한 단계적 기술 이전을 제공합니다.
              </p>
            </div>

            <div className="space-y-8 sm:space-y-12">
              <div className="flex flex-col md:flex-row gap-6 sm:gap-8">
                <div className="shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-brand-950 text-white flex items-center justify-center font-bold text-lg sm:text-xl shadow-xl">01</div>
                <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl sm:rounded-3xl flex-1 border border-slate-100">
                  <h4 className="text-lg sm:text-xl font-bold mb-3 text-brand-950">미수금 회수 프로젝트</h4>
                  <p className="text-slate-600 mb-4 text-xs sm:text-sm font-light leading-relaxed">당사 전문 인력과 자동화 시스템을 통해 미수 채권을 공동 관리하며 즉각적인 회수 효율성을 증명합니다.</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 sm:gap-8">
                <div className="shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-brand-500 text-white flex items-center justify-center font-bold text-lg sm:text-xl shadow-xl">02</div>
                <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl sm:rounded-3xl flex-1 border border-slate-100">
                  <h4 className="text-lg sm:text-xl font-bold mb-3 text-brand-950">SaaS 시스템 도입 및 최적화</h4>
                  <p className="text-slate-600 mb-4 text-xs sm:text-sm font-light leading-relaxed">고도화된 리걸테크 SaaS 솔루션을 귀사의 워크플로우에 통합하고 실무자 교육을 지원합니다.</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 sm:gap-8">
                <div className="shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-accent text-white flex items-center justify-center font-bold text-lg sm:text-xl shadow-xl">03</div>
                <div className="bg-brand-950 text-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl flex-1 shadow-2xl relative overflow-hidden">
                  <Zap size={100} className="absolute -right-6 -bottom-6 sm:-right-10 sm:-bottom-10 text-white opacity-5" />
                  <h4 className="text-lg sm:text-xl font-bold mb-3">완전 내재화 및 기술 고도화</h4>
                  <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">독자적인 회수 업무 완결을 지원하며, 당사는 기술 컨설팅 파트너로 전환됩니다.</p>
                  <p className="mt-4 text-brand-500 font-bold text-[9px] sm:text-[10px] uppercase tracking-widest italic">Final Goal: Samsung Securities Internal Risk Hub</p>
                </div>
              </div>
            </div>
          </PageWrapper>

          {/* 14. CLOSING */}
          <PageWrapper id="closing" className="flex flex-col justify-center border-b-0 min-h-[70vh] sm:min-h-[90vh]">
            <div className="text-center max-w-2xl mx-auto space-y-8 sm:space-y-12">
              <div className="inline-block p-4 sm:p-6 bg-brand-950 text-white rounded-2xl sm:rounded-[2rem] shadow-2xl rotate-3">
                <Scale size={40} sm:size={56} />
              </div>
              <h2 className="text-3xl sm:text-5xl font-sans text-brand-950 leading-[1.1] font-black text-balance tracking-tighter">
                품격 있는 자산 관리의 완성,<br />
                <span className="text-brand-500 italic font-medium underline decoration-brand-500/20 underline-offset-8 decoration-8">가치 복원(Upside)</span>으로 증명하겠습니다.
              </h2>
              <p className="text-slate-500 text-lg sm:text-xl leading-relaxed text-balance font-light px-4 text-pretty">
                단순한 외부 위탁사가 아닌,<br />삼성증권의 신뢰를 완성하는 <span className="text-brand-950 font-bold">전략적 엔진</span>이고 싶습니다.
              </p>
              <div className="flex flex-col items-center gap-6">
                <div className="pt-8 sm:pt-16">
                  <div className="flex justify-center gap-6 sm:gap-8 mb-6">
                    <div className="w-8 sm:w-12 h-0.5 bg-slate-200" />
                    <div className="w-2 h-0.5 bg-brand-900" />
                    <div className="w-8 sm:w-12 h-0.5 bg-slate-200" />
                  </div>
                  <p className="text-[8px] sm:text-[10px] text-slate-400 italic uppercase tracking-[0.4em] font-medium leading-none">
                    Strategy for Samsung Securities · 2026
                  </p>
                </div>
              </div>
            </div>
          </PageWrapper>

        </div>

        {/* Floating Utilities */}
        <div className="fixed bottom-10 right-10 flex flex-col gap-4 z-50 print:hidden">
          <button 
            onClick={() => window.open(window.location.href, '_blank')}
            className="p-5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-slate-100 rounded-3xl text-brand-500 hover:text-brand-600 transition-all hover:-translate-y-1 flex items-center justify-center group relative"
          >
            <ExternalLink size={20} />
            <div className="absolute right-full mr-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <div className="bg-slate-900 text-white text-[10px] px-4 py-2 rounded-xl shadow-2xl border border-white/10">
                <p className="font-bold">새 창에서 열기</p>
                <p className="text-white/50 font-light italic">PDF 다운로드를 위해 권장합니다.</p>
              </div>
            </div>
          </button>
          <button 
            onClick={() => window.print()}
            className="p-5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-slate-100 rounded-3xl text-slate-400 hover:text-brand-900 transition-all hover:-translate-y-1 hidden sm:flex items-center justify-center"
          >
            <Printer size={20} />
          </button>
          <button 
            onClick={() => window.print()}
            className="p-5 bg-brand-950 shadow-[0_20px_40px_rgba(15,23,42,0.3)] rounded-3xl text-white hover:bg-brand-900 transition-all hover:-translate-y-1 flex items-center justify-center group relative border border-white/10"
          >
            <Download size={22} />
            <div className="absolute right-full mr-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              <div className="bg-slate-900 text-white text-[10px] px-4 py-2 rounded-xl shadow-2xl border border-white/10">
                <p className="font-bold mb-1">PDF 리포트 다운로드</p>
                <p className="text-white/50 font-light">브라우저 인쇄 기능을 활용해 저장됩니다.<br />(새 창에서 실행 권장)</p>
              </div>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
}
