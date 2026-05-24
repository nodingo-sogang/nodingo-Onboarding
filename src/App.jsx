import { useState, useEffect } from "react";

// ─────────────────────────── [1] 글로벌 목업 데이터 정의 ────────────────────────────
const MOCK_PERSONAS = [
  { name: "POLITICS", description: "정치" },
  { name: "ECONOMY", description: "경제" },
  { name: "TECHNOLOGY", description: "기술" },
  { name: "SOCIETY", description: "사회" },
  { name: "CULTURE", description: "문화" },
  { name: "WORLD", description: "세계" }
];

const MOCK_MACROS = {
  POLITICS:   [
    {id:1, word:"국내정치"}, {id:2, word:"외교/안보"}, {id:3, word:"선거/정당"}, 
    {id:4, word:"국회/입법"}, {id:101, word:"정부/행정"}, {id:102, word:"지방자치"}
  ],
  ECONOMY:    [
    {id:5, word:"주식/증시"}, {id:6, word:"부동산"}, {id:7, word:"가상화폐"}, 
    {id:8, word:"금리/환율"}, {id:103, word:"창업/기업"}, {id:104, word:"소비/물가"}
  ],
  TECHNOLOGY: [
    {id:9, word:"인공지능"}, {id:10, word:"반도체"}, {id:11, word:"모바일"}, 
    {id:12, word:"우주/항공"}, {id:105, word:"보안/해킹"}, {id:106, word:"게임/SW"}
  ],
  SOCIETY:    [
    {id:13, word:"교육/입시"}, {id:14, word:"환경/기후"}, {id:15, word:"노동/고용"}, 
    {id:16, word:"의료/보건"}, {id:107, word:"사건/사고"}, {id:108, word:"지역/사회"}
  ],
  CULTURE:    [
    {id:17, word:"영화/OTT"}, {id:18, word:"대중음악"}, {id:19, word:"공연/전시"}, 
    {id:20, word:"패션/뷰티"}, {id:109, word:"도서/문학"}, {id:110, word:"여행/레저"}
  ],
  WORLD:      [
    {id:21, word:"미국/북미"}, {id:22, word:"중국/동북아"}, {id:23, word:"유럽/중동"}, 
    {id:24, word:"글로벌경제"}, {id:111, word:"국제기구"}, {id:112, word:"중남미/아프리카"}
  ]
};

// 시안 테스트 및 현실감 있는 구성을 위해 모바일, 보안/해킹, 우주/항공 등의 구체적 소주제 매핑을 확장했습니다.
const MOCK_SPECIFICS = {
  1:[{id:201,word:"여야갈등",type:"이슈"},{id:202,word:"인사개편",type:"인물"},{id:203,word:"법안처리",type:"이슈"},{id:204,word:"개헌논의",type:"이슈"},{id:205,word:"국정수행",type:"지표"},{id:206,word:"여론조사",type:"지표"}],
  2:[{id:207,word:"한미동맹",type:"이슈"},{id:208,word:"북핵문제",type:"이슈"},{id:209,word:"사드배치",type:"지역"},{id:210,word:"자유무역",type:"기업"}],
  5:[{id:213,word:"코스피",type:"지표"},{id:214,word:"나스닥",type:"지표"},{id:215,word:"배당주",type:"기업"},{id:216,word:"IPO법안",type:"이슈"}],
  9:[{id:901,word:"LLM 모델",type:"기술"},{id:902,word:"생성형 AI",type:"기술"},{id:903,word:"GPU 공급",type:"산업"},{id:904,word:"AI 윤리",type:"이슈"},{id:905,word:"딥페이크",type:"이슈"},{id:906,word:"온디바이스",type:"기술"}],
  11:[{id:1101,word:"스마트폰",type:"기기"},{id:1102,word:"폴더블 디스플레이",type:"기술"},{id:1103,word:"6G 네트워킹",type:"기술"},{id:1104,word:"모바일 앱 생태계",type:"산업"},{id:1105,word:"애플페이",type:"서비스"},{id:1106,word:"롤러블폰",type:"기기"}],
  12:[{id:1201,word:"달 탐사선",type:"우주"},{id:1202,word:"화성 이주계획",type:"우주"},{id:1203,word:"민간 우주선",type:"산업"},{id:1204,word:"스페이스X",type:"기업"},{id:1205,word:"저궤도 위성",type:"기술"},{id:1206,word:"우주 쓰레기",type:"이슈"}],
  105:[{id:10501,word:"랜섬웨어 방어",type:"보안"},{id:10502,word:"해킹 트래픽",type:"사고"},{id:10503,word:"제로 트러스트",type:"기술"},{id:10504,word:"보안 패치",type:"소프트웨어"},{id:10505,word:"피싱 메일",type:"사고"},{id:10506,word:"클라우드 보안",type:"기술"}]
};

const PALETTE = {
  bg: "#F8F9F4",      
  brand: "#2A5A31",   
  tickerBg: "#1A4321",
  accent: "#5B7FD4",
  border: "#DCE4DC",
  text: "#1A2E1D",
  textSub: "#8A9A8A"
};

// ─────────────────────────── [2] UI 하위 컴포넌트 ────────────────────────────

function LoginPage({ onLoginSuccess }) {
  return (
    <div style={{ width: "100%", maxWidth: "390px", minHeight: "100vh", margin: "0 auto", background: PALETTE.bg, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <div style={{ background: PALETTE.tickerBg, padding: "12px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 50, animation: "ticker 25s linear infinite", whiteSpace: "nowrap", width: "max-content" }}>
          {["AI, 국회 입법보조 시스템 도입 검토", "한국은행 기준금리 동결 결정", "나스닥 최고치 경신", "반도체 수출 급증"].concat(["AI, 국회 입법보조 시스템 도입 검토", "한국은행 기준금리 동결 결정", "나스닥 최고치 경신", "반도체 수출 급증"]).map((text, i) => (
            <span key={i} style={{ color: "#A3C1A3", fontSize: 11 }}>● {text}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: "40px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: PALETTE.brand, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 12h16M4 6h16M4 18h10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/></svg>
          </div>
          <span style={{ fontSize: 14, fontWeight: 800, color: PALETTE.brand, letterSpacing: "1px" }}>NEWAI</span>
        </div>
        <h1 style={{ fontFamily: "serif", fontSize: 34, color: "#1a2e1d", marginBottom: 4, fontWeight: 800 }}>Welcome to <span style={{ color: PALETTE.brand, fontStyle: "italic" }}>NewAI</span></h1>
        <p style={{ fontSize: 15, color: PALETTE.textSub, marginBottom: 40 }}>Your News, Personalized</p>
        
        <label style={{ fontSize: 13, fontWeight: 700, color: PALETTE.text, display: "block", marginBottom: 8 }}>이메일</label>
        <input placeholder="이메일을 입력하세요" style={{ width: "100%", padding: 16, borderRadius: 12, border: `1.5px solid ${PALETTE.border}`, marginBottom: 20, outline: "none", boxSizing: "border-box", background: "#fff" }} />
        
        <label style={{ fontSize: 13, fontWeight: 700, color: PALETTE.text, display: "block", marginBottom: 8 }}>비밀번호</label>
        <div style={{ position: "relative", marginBottom: 32 }}>
          <input type="password" placeholder="비밀번호를 입력하세요" style={{ width: "100%", padding: 16, borderRadius: 12, border: `1.5px solid ${PALETTE.border}`, outline: "none", boxSizing: "border-box", background: "#fff" }} />
        </div>

        <button onClick={() => onLoginSuccess()} style={{ width: "100%", padding: 18, borderRadius: 12, background: PALETTE.brand, color: "#fff", border: "none", fontWeight: 700, fontSize: 16, cursor: "pointer", marginBottom: 20 }}>로그인</button>
        
        <div style={{ display: "flex", alignItems: "center", marginBottom: 20, gap: 10 }}>
          <div style={{ flex: 1, height: 1, background: PALETTE.border }} />
          <span style={{ fontSize: 12, color: PALETTE.textSub }}>또는</span>
          <div style={{ flex: 1, height: 1, background: PALETTE.border }} />
        </div>

        <button 
          onClick={() => { localStorage.setItem("accessToken", "MOCK"); onLoginSuccess(); }}
          style={{ width: "100%", padding: 18, borderRadius: 12, background: "#03C75A", color: "#fff", border: "none", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", fontSize: 16 }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z" fill="#fff" /></svg>
          네이버로 시작하기
        </button>
      </div>
    </div>
  );
}

const SelectCard = ({ title, selected, onClick, badge }) => (
  <div onClick={onClick} style={{ 
    background: "#fff", padding: "20px 12px", borderRadius: 20, border: `2px solid ${selected ? PALETTE.accent : PALETTE.border}`, 
    cursor: "pointer", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transition: "all 0.2s ease",
    boxShadow: selected ? "0 4px 12px rgba(91,127,212,0.1)" : "none"
  }}>
    {badge && (
      <div style={{ position: "absolute", top: 8, right: 8, width: 18, height: 18, background: PALETTE.accent, color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>
        {badge}
      </div>
    )}
    <div style={{ fontSize: 14, fontWeight: 700, color: PALETTE.text, textAlign: "center", wordBreak: "keep-all" }}>
      {title}
    </div>
  </div>
);

function LoadingPage({ selSpecifics, allSpecifics, onFinish }) {
  const [showButton, setShowButton] = useState(false);
  useEffect(() => { const timer = setTimeout(() => setShowButton(true), 2500); return () => clearTimeout(timer); }, []);
  
  const selectedWords = (allSpecifics || []).filter(s => selSpecifics?.has(s.id)).map(s => s.word);

  return (
    <div style={{ width: "100%", maxWidth: "390px", minHeight: "100vh", margin: "0 auto", background: "#1F2022", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, boxSizing: "border-box" }}>
      <div style={{ position: "relative", width: "100%", height: 320, marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 110, height: 110, borderRadius: "50%", background: "#0066FF", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5, boxShadow: "0 0 25px rgba(0,66,255,0.5)" }}>
          <span style={{ fontSize: 14, fontWeight: 700 }}>내 관심사</span>
        </div>
        
        {selectedWords.map((word, i) => {
          const total = selectedWords.length;
          const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
          const radiusX = total > 4 ? 38 : 35;
          const radiusY = total > 4 ? 36 : 33;
          
          return (
            <div key={i} style={{ 
              position: "absolute", 
              left: `${50 + Math.cos(angle) * radiusX}%`, 
              top: `${50 + Math.sin(angle) * radiusY}%`, 
              transform: "translate(-50%, -50%)", 
              padding: "10px 14px", 
              background: "rgba(255,255,255,0.07)", 
              border: "1px solid rgba(255,255,255,0.18)", 
              borderRadius: 22, 
              fontSize: 12, 
              color: "#fff", 
              whiteSpace: "nowrap",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}>
              {word}
            </div>
          );
        })}
      </div>
      {showButton && <button onClick={onFinish} style={{ width: "80%", padding: "16px 0", borderRadius: 30, background: "#0066FF", color: "#fff", border: "none", fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 20 }}>그래프 탐색하기 →</button>}
    </div>
  );
}

// ─────────────────────────── [3] NEWS GRAPH 메인 컴포넌트 ────────────────────────────

function GraphMainView({ selPersona, selMacros, selSpecifics, allSpecifics, MOCK_MACROS }) {
  const [centerMode, setCenterMode] = useState("persona"); 
  const [activeMacroId, setActiveMacroId] = useState(null); 
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [dimensions, setDimensions] = useState({ cx: 195, cy: 300 });
  const [isCardOpen, setIsCardOpen] = useState(true);

  useEffect(() => {
    const updateDimensions = () => {
      const container = document.getElementById("graph-container");
      if (container) {
        setDimensions({
          cx: container.clientWidth / 2,
          cy: container.clientHeight / 2 - 30 
        });
      }
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    const { cx, cy } = dimensions;
    let tempNodes = [];
    let tempEdges = [];
    const currentPersona = selPersona || MOCK_PERSONAS[0];

    if (centerMode === "persona") {
      tempNodes.push({
        id: "center_persona",
        label: currentPersona.description,
        x: cx, y: cy,
        size: 80,
        isCenter: true
      });

      const chosenMacros = Array.from(selMacros || []).map(id => 
        Object.values(MOCK_MACROS).flat().find(m => m.id === id)
      ).filter(Boolean);

      const radius = 115; 
      chosenMacros.forEach((macro, i) => {
        const angle = (i / chosenMacros.length) * Math.PI * 2 - Math.PI / 2;
        tempNodes.push({
          id: `m_${macro.id}`,
          macroId: macro.id,
          label: macro.word,
          x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius,
          size: 72,
          isCenter: false
        });
        tempEdges.push({ from: "center_persona", to: `m_${macro.id}`, id: `e_c_${macro.id}` });
      });

    } else if (centerMode === "macro" && activeMacroId) {
      const currentMacro = Object.values(MOCK_MACROS).flat().find(m => m.id === activeMacroId);
      
      tempNodes.push({
        id: `center_macro_${activeMacroId}`,
        label: currentMacro ? currentMacro.word : "기술",
        x: cx, y: cy,
        size: 80,
        isCenter: true
      });

      const matchedSpecs = (allSpecifics || []).filter(s => {
        if (!selSpecifics?.has(s.id)) return false;
        const sIdStr = s.id.toString();
        return sIdStr.startsWith(activeMacroId.toString()) || Math.floor(s.id / 100) === activeMacroId || Math.floor(s.id / 1000) === activeMacroId;
      });

      const radius = 115;
      matchedSpecs.forEach((spec, j) => {
        const angle = (j / matchedSpecs.length) * Math.PI * 2 - Math.PI / 2;
        tempNodes.push({
          id: `s_${spec.id}`,
          label: spec.word,
          x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius,
          size: 70,
          isCenter: false
        });
        tempEdges.push({ from: `center_macro_${activeMacroId}`, to: `s_${spec.id}`, id: `e_m_${spec.id}` });
      });
    }

    setNodes(tempNodes);
    setEdges(tempEdges);
  }, [centerMode, activeMacroId, selPersona, selMacros, selSpecifics, allSpecifics, MOCK_MACROS, dimensions]);

  const handleNodeClick = (node) => {
    if (node.macroId) {
      setActiveMacroId(node.macroId);
      setCenterMode("macro"); 
      setIsCardOpen(true); 
    }
  };

  const chosenMacrosList = Array.from(selMacros || []).map(id => 
    Object.values(MOCK_MACROS).flat().find(m => m.id === id)
  ).filter(Boolean);

  return (
    <div style={{ width: "100%", maxWidth: "390px", height: "100vh", margin: "0 auto", background: PALETTE.bg, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative", userSelect: "none" }}>
      
      <div style={{ padding: "40px 24px 16px", display: "flex", flexDirection: "column", gap: 8, background: PALETTE.bg }}>
        <span style={{ fontSize: 14, fontFamily: "serif", fontWeight: 700, color: PALETTE.brand, fontStyle: "italic", letterSpacing: "0.5px" }}>NewAI</span>
        <span style={{ fontSize: 32, fontFamily: "serif", fontWeight: 800, color: PALETTE.text, letterSpacing: "-0.5px", marginTop: -4 }}>News Graph</span>
      </div>

      <div style={{ padding: "0 20px 20px", display: "flex", gap: 8, overflowX: "auto", whiteSpace: "nowrap" }} className="no-scrollbar">
        <button onClick={() => { setCenterMode("persona"); setActiveMacroId(null); setIsCardOpen(true); }} style={{ padding: "10px 24px", borderRadius: 24, border: "none", fontSize: 14, fontWeight: 700, background: centerMode === "persona" ? PALETTE.brand : "#EAEBE5", color: centerMode === "persona" ? "#FFFFFF" : PALETTE.text, cursor: "pointer", transition: "0.2s" }}>전체</button>
        {chosenMacrosList.map((macro) => {
          const isCurrentActive = centerMode === "macro" && activeMacroId === macro.id;
          return (
            <button key={macro.id} onClick={() => { setActiveMacroId(macro.id); setCenterMode("macro"); setIsCardOpen(true); }} style={{ padding: "10px 24px", borderRadius: 24, border: "none", fontSize: 14, fontWeight: 700, background: isCurrentActive ? PALETTE.brand : "#EAEBE5", color: isCurrentActive ? "#FFFFFF" : PALETTE.text, cursor: "pointer", transition: "0.2s" }}>{macro.word}</button>
          );
        })}
      </div>

      <div style={{ flex: 1, position: "relative" }} id="graph-container">
        <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
          {edges.map((edge) => {
            const s = nodes.find(n => n.id === edge.from), t = nodes.find(n => n.id === edge.to);
            if (!s || !t) return null;
            return <line key={edge.id} x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke="#CCCBC4" strokeWidth="1.5" strokeDasharray="3, 3" opacity={0.7} />;
          })}
        </svg>

        {nodes.map((node) => (
          <div key={node.id} onClick={() => handleNodeClick(node)} 
               style={{ position: "absolute", left: node.x, top: node.y, transform: "translate(-50%, -50%)", width: node.size + 14, height: node.size - 12, borderRadius: "20px", background: "#FFFFFF", border: node.isCenter ? `2px solid ${PALETTE.brand}` : `1px solid ${PALETTE.border}`, boxShadow: "0 6px 16px rgba(0,0,0,0.04)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.3s ease", padding: "6px", boxSizing: "border-box" }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: PALETTE.text, textAlign: "center", wordBreak: "keep-all" }}>{node.label}</span>
          </div>
        ))}

        {isCardOpen && (
          <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", width: "calc(100% - 40px)", background: "#FFFFFF", padding: "20px 24px", borderRadius: 24, border: `1px solid ${PALETTE.border}`, boxSizing: "border-box", boxShadow: "0 10px 25px rgba(0,0,0,0.05)", transition: "all 0.2s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: PALETTE.text }}>주제: {centerMode === "persona" ? selPersona?.description || "정치" : Object.values(MOCK_MACROS).flat().find(m => m.id === activeMacroId)?.word || "기술"}</span>
              <span onClick={(e) => { e.stopPropagation(); setIsCardOpen(false); }} style={{ fontSize: 16, color: PALETTE.textSub, cursor: "pointer", padding: "4px 8px" }}>✕</span>
            </div>
            <p style={{ margin: "4px 0", fontSize: 14, fontWeight: 600, color: "#4A5568" }}>관련 뉴스 개수: 15개</p>
            <p style={{ margin: "4px 0", fontSize: 14, fontWeight: 600, color: "#4A5568" }}>가장 많이 언급된 키워드: {centerMode === "persona" ? chosenMacrosList[0]?.word || "이슈" : "인공지능"}</p>
          </div>
        )}

        <div onClick={() => { localStorage.clear(); window.location.reload(); }} style={{ position: "absolute", bottom: -10, left: 20, fontSize: 10, color: PALETTE.textSub, textDecoration: "underline", cursor: "pointer", opacity: 0.3 }}>초기화</div>
      </div>

      <div style={{ height: 72, background: "#FFFFFF", display: "flex", justifyContent: "space-around", alignItems: "center", borderTop: `1px solid ${PALETTE.border}`, paddingBottom: 8 }}>
        {["탐색", "스크랩", "피드", "프로필"].map((tab, idx) => (
          <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", color: idx === 0 ? PALETTE.brand : PALETTE.textSub }}>
            <span style={{ fontSize: 18 }}>{idx === 0 ? "⚙️" : idx === 1 ? "🔖" : idx === 2 ? "📰" : "👤"}</span>
            <span style={{ fontSize: 11, fontWeight: 700 }}>{tab}</span>
          </div>
        ))}
      </div>

    </div>
  );
}

// ─────────────────────────── [4] 최상위 App 메인 통제부 ────────────────────────────
export default function App() {
  const [token, setToken] = useState(localStorage.getItem("accessToken"));
  const [isCompleted, setIsCompleted] = useState(localStorage.getItem("onboardingComplete"));
  const [isLoading, setIsLoading] = useState(false); 
  const [step, setStep] = useState(1);
  const [selPersona, setSelPersona] = useState(null);
  const [selMacros, setSelMacros] = useState(new Set());
  const [selSpecifics, setSelSpecifics] = useState(new Set());

  const macros = selPersona ? MOCK_MACROS[selPersona.name] || [] : [];
  
  // 전체 소주제 풀(Pool) 생성 로직
  let allSpecifics = [];
  selMacros.forEach(id => { 
    const macroObj = Object.values(MOCK_MACROS).flat().find(m => m.id === id);
    const macroName = macroObj ? macroObj.word : "주제";
    const found = MOCK_SPECIFICS[id] || [1,2,3,4,5,6].map(n => ({ id: id*100+n, word: `${macroName} 키워드 ${n}`, type: "이슈" }));
    allSpecifics = [...allSpecifics, ...found]; 
  });

  if (!token) return <LoginPage onLoginSuccess={() => setToken("MOCK")} />;
  if (isLoading) return <LoadingPage selSpecifics={selSpecifics} allSpecifics={allSpecifics} onFinish={() => { localStorage.setItem("onboardingComplete", "true"); setIsCompleted("true"); setIsLoading(false); }} />;
  if (isCompleted) return <GraphMainView selPersona={selPersona} selMacros={selMacros} selSpecifics={selSpecifics} allSpecifics={allSpecifics} MOCK_MACROS={MOCK_MACROS} />;

  const toggle = (id, type) => {
    const target = type === "macro" ? setSelMacros : setSelSpecifics;
    target(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else if (next.size < 6) next.add(id);
      return next;
    });
  };

  const canNext = (step === 1 && selPersona) || (step === 2 && selMacros.size > 0) || (step === 3 && selSpecifics.size > 0);

  return (
    <div style={{ width: "100%", maxWidth: "390px", minHeight: "100vh", margin: "0 auto", background: "#F0EDE8", padding: "20px 16px", position: "relative", boxSizing: "border-box" }}>
      
      {/* 인디케이터 바 */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: PALETTE.accent }}>STEP {step} / 3</div>
        <div style={{ height: 4, background: "#D8D4CF", borderRadius: 2, marginTop: 6 }}>
          <div style={{ width: `${(step / 3) * 100}%`, height: "100%", background: PALETTE.accent, borderRadius: 2 }} />
        </div>
      </div>

      <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 24, color: PALETTE.text }}>
        {step === 1 ? "분야 선택" : step === 2 ? "주제 선택 (최대 6개)" : "키워드 선택 (최대 6개)"}
      </h1>
      
      {/* 메인 선택 리스트 본문 */}
      <div style={{ paddingBottom: 120 }}>
        {step === 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {MOCK_PERSONAS.map(p => <SelectCard key={p.name} title={p.description} selected={selPersona?.name === p.name} onClick={() => setSelPersona(p)} />)}
          </div>
        )}
        
        {step === 2 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {macros.map(m => <SelectCard key={m.id} title={m.word} selected={selMacros.has(m.id)} onClick={() => toggle(m.id, "macro")} />)}
          </div>
        )}
        
        {/* 🌟 [수정 핵심 포인트] STEP 3: 고른 중주제별로 소주제 카드를 분류하여 섹션화 */}
        {step === 3 && Array.from(selMacros).map(macroId => {
          const macroObj = Object.values(MOCK_MACROS).flat().find(m => m.id === macroId);
          const macroName = macroObj ? macroObj.word : "선택 주제";
          
          // 해당 중주제에 종속된 소주제 필터링
          const specificItems = MOCK_SPECIFICS[macroId] || [1,2,3,4,5,6].map(n => ({ id: macroId*100+n, word: `${macroName} 키워드 ${n}` }));

          return (
            <div key={macroId} style={{ marginBottom: 28 }}>
              {/* 중주제 서브 헤더 타이틀 */}
              <h2 style={{ fontSize: 14, fontWeight: 700, color: PALETTE.text, marginBottom: 12, paddingLeft: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: PALETTE.accent }}>●</span> {macroName} <span style={{ fontSize: 12, fontWeight: 500, color: PALETTE.textSub }}>(최대 6개)</span>
              </h2>
              
              {/* 해당 섹션의 소주제 그리드 */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {specificItems.map(s => (
                  <SelectCard 
                    key={s.id} 
                    title={s.word} 
                    selected={selSpecifics.has(s.id)} 
                    onClick={() => toggle(s.id, "specific")} 
                    badge={selSpecifics.has(s.id) ? Array.from(selSpecifics).indexOf(s.id) + 1 : null} 
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* 하단 고정 제어 버튼 */}
      <button 
        onClick={() => step < 3 ? setStep(step + 1) : setIsLoading(true)} 
        disabled={!canNext} 
        style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", width: "calc(100% - 32px)", maxWidth: "358px", padding: 16, borderRadius: 99, border: "none", background: canNext ? PALETTE.accent : "#C8C4BE", color: "#fff", fontWeight: 700, cursor: canNext ? "pointer" : "default", boxShadow: "0 8px 20px rgba(0,0,0,0.1)" }}
      >
        {step === 3 ? "가입 완료" : "다음 단계로"}
      </button>

    </div>
  );
}