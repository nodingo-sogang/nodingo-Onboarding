import { useState, useEffect } from "react";

// 백엔드 API 기본 주소 설정
const API_BASE = "http://localhost:8080";

const PALETTE = {
  bg: "#F9FBF9",       // 캡처 이미지의 부드러운 오프화이트 배경색
  brand: "#0066FF",    // Nodingo Blue
  brandDark: "#004Cbf",// 폼 로그인 버튼용 다크 블루
  tickerBg: "#1A2E1D", // 티커 배경 (기존 다크 그린톤 유지 혹은 어두운 색)
  accent: "#0066FF",
  border: "#DCE4DC",
  text: "#1A2E1D",
  textSub: "#8A9A8A"
};

// ─────────────────────────── [1] UI 하위 컴포넌트 ────────────────────────────

function LoginPage({ onLoginSuccess }) {
  // 백엔드 명세서에 따른 실제 로그인 진입 주소
  const handleNaverLogin = () => {
    window.location.href = `${API_BASE}/oauth2/authorization/naver`;
  };

  return (
    <div style={{ width: "100%", maxWidth: "390px", minHeight: "100vh", margin: "0 auto", background: PALETTE.bg, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      
      {/* 상단 티커 (흐르는 뉴스) */}
      <div style={{ background: PALETTE.tickerBg, padding: "12px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", gap: 50, animation: "ticker 25s linear infinite", whiteSpace: "nowrap", width: "max-content" }}>
          {["한국은행 기준금리 동결 결정", "나스닥 최고치 경신", "반도체 수출 급증"].concat(["한국은행 기준금리 동결 결정", "나스닥 최고치 경신", "반도체 수출 급증"]).map((text, i) => (
            <span key={i} style={{ color: "#A3C1A3", fontSize: 11 }}>● {text}</span>
          ))}
        </div>
      </div>

      <div style={{ padding: "40px 24px" }}>
        {/* Nodingo 로고와 앱 이름 */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: PALETTE.brand, display: "flex", alignItems: "center", justifyContent: "center" }}>
             {/* 파란색 클러스터 Nodingo 아이콘 */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3.5" fill="#fff"/>
              <circle cx="12" cy="4" r="2.5" fill="#fff" opacity="0.8"/>
              <circle cx="12" cy="20" r="2.5" fill="#fff" opacity="0.8"/>
              <circle cx="4" cy="12" r="2.5" fill="#fff" opacity="0.8"/>
              <circle cx="20" cy="12" r="2.5" fill="#fff" opacity="0.8"/>
            </svg>
          </div>
          <span style={{ fontSize: 18, fontWeight: 900, color: "#1A2E1D", letterSpacing: "1px" }}>NODINGO</span>
        </div>

        {/* 타이틀 영역 */}
        <h1 style={{ fontFamily: "serif", fontSize: 40, color: "#1A2E1D", margin: "0 0 8px 0", fontWeight: 800 }}>
          Welcome to <span style={{ color: PALETTE.brand, fontStyle: "italic" }}>Nodingo</span>
        </h1>
        <p style={{ fontSize: 16, color: PALETTE.textSub, margin: "0 0 40px 0" }}>Your Personal News Graph</p>

        {/* 이메일 입력 폼 */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 14, fontWeight: 800, color: PALETTE.text, display: "block", marginBottom: 8 }}>이메일</label>
          <input 
            placeholder="이메일을 입력하세요" 
            style={{ width: "100%", padding: "16px", borderRadius: 12, border: `1.5px solid ${PALETTE.border}`, outline: "none", boxSizing: "border-box", background: "#fff", fontSize: 15, color: PALETTE.text }} 
          />
        </div>
        
        {/* 비밀번호 입력 폼 */}
        <div style={{ marginBottom: 32 }}>
          <label style={{ fontSize: 14, fontWeight: 800, color: PALETTE.text, display: "block", marginBottom: 8 }}>비밀번호</label>
          <input 
            type="password" 
            placeholder="비밀번호를 입력하세요" 
            style={{ width: "100%", padding: "16px", borderRadius: 12, border: `1.5px solid ${PALETTE.border}`, outline: "none", boxSizing: "border-box", background: "#fff", fontSize: 15, color: PALETTE.text }} 
          />
        </div>

        {/* 일반 로그인 버튼 */}
        <button 
          onClick={() => alert("현재 네이버 소셜 로그인만 지원합니다.")}
          style={{ width: "100%", padding: 18, borderRadius: 12, background: PALETTE.brandDark, color: "#fff", border: "none", fontWeight: 800, fontSize: 16, cursor: "pointer", marginBottom: 24, boxShadow: "0 4px 12px rgba(0,76,191,0.2)" }}
        >
          로그인
        </button>
        
        {/* 구분선 */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 24, gap: 12 }}>
          <div style={{ flex: 1, height: 1, background: PALETTE.border }} />
          <span style={{ fontSize: 12, color: PALETTE.textSub, fontWeight: 500 }}>또는</span>
          <div style={{ flex: 1, height: 1, background: PALETTE.border }} />
        </div>

        {/* 네이버 소셜 로그인 버튼 */}
        <button 
          onClick={handleNaverLogin}
          style={{ width: "100%", padding: 18, borderRadius: 12, background: "#03C75A", color: "#fff", border: "none", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer", fontSize: 16, boxShadow: "0 4px 12px rgba(3,199,90,0.2)" }}
        >
          <span style={{ fontSize: 18, fontWeight: 900, fontFamily: "sans-serif" }}>N</span> 네이버로 시작하기
        </button>
      </div>
    </div>
  );
}

const SelectCard = ({ title, selected, onClick, badge }) => (
  <div onClick={onClick} style={{ 
    background: "#fff", padding: "20px 12px", borderRadius: 20, border: `2px solid ${selected ? PALETTE.accent : PALETTE.border}`, 
    cursor: "pointer", position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transition: "all 0.2s ease",
    boxShadow: selected ? "0 4px 12px rgba(0,102,255,0.15)" : "none"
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

function LoadingPage({ selectedWords, onFinish }) {
  const [showButton, setShowButton] = useState(false);
  useEffect(() => { const timer = setTimeout(() => setShowButton(true), 2500); return () => clearTimeout(timer); }, []);

  return (
    <div style={{ width: "100%", maxWidth: "390px", minHeight: "100vh", margin: "0 auto", background: "#1F2022", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, boxSizing: "border-box" }}>
      <div style={{ position: "relative", width: "100%", height: 320, marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 110, height: 110, borderRadius: "50%", background: "#0066FF", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5, boxShadow: "0 0 25px rgba(0,102,255,0.5)" }}>
          <span style={{ fontSize: 14, fontWeight: 700 }}>내 관심사</span>
          <span style={{ fontSize: 10, marginTop: 4 }}>분석 및 임베딩 중...</span>
        </div>
        
        {selectedWords.map((word, i) => {
          const total = selectedWords.length;
          const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
          const radiusX = total > 4 ? 38 : 35;
          const radiusY = total > 4 ? 36 : 33;
          
          return (
            <div key={i} style={{ 
              position: "absolute", left: `${50 + Math.cos(angle) * radiusX}%`, top: `${50 + Math.sin(angle) * radiusY}%`, 
              transform: "translate(-50%, -50%)", padding: "10px 14px", background: "rgba(255,255,255,0.07)", 
              border: "1px solid rgba(255,255,255,0.18)", borderRadius: 22, fontSize: 12, color: "#fff", 
              whiteSpace: "nowrap", boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
            }}>
              {word}
            </div>
          );
        })}
      </div>
      {showButton && <button onClick={onFinish} style={{ width: "80%", padding: "16px 0", borderRadius: 30, background: "#0066FF", color: "#fff", border: "none", fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 20 }}>완료 대기 (메인 연동 중지됨)</button>}
    </div>
  );
}

// ─────────────────────────── [2] 최상위 App 메인 컴포넌트 ────────────────────────────
export default function App() {
  const [token, setToken] = useState(localStorage.getItem("accessToken"));
  const [isCompleted, setIsCompleted] = useState(localStorage.getItem("onboardingComplete"));
  const [isLoading, setIsLoading] = useState(false); 
  const [step, setStep] = useState(1);

  // [상태] API에서 받아올 데이터 배열
  const [personasData, setPersonasData] = useState([]);
  const [macrosData, setMacrosData] = useState([]);
  const [specificsData, setSpecificsData] = useState([]);

  // [상태] 사용자가 선택한 데이터
  const [selPersona, setSelPersona] = useState(null); // 무조건 1개
  const [selMacro, setSelMacro] = useState(null);     // 무조건 1개 (명세서 반영)
  const [selSpecifics, setSelSpecifics] = useState(new Set()); // 1~6개

  // [API] OAuth2 콜백 토큰 추출 및 페르소나 데이터 로드
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");

    if (accessToken && refreshToken) {
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      setToken(accessToken);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  // [API] 로그인(토큰 보유) 상태일 때 페르소나 리스트를 불러옵니다.
  useEffect(() => {
    if (token && !isCompleted && step === 1) {
      fetch(`${API_BASE}/api/users/personas`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if(data.success) setPersonasData(data.data.contents);
      })
      .catch(err => console.error("페르소나 로드 실패:", err));
    }
  }, [token, isCompleted, step]);

  // [API] 단계 이동(Next) 핸들러
  const handleNextStep = () => {
    if (step === 1 && selPersona) {
      // STEP 2로 넘어가면서 선택한 페르소나의 중분류(Macro) 조회
      fetch(`${API_BASE}/api/users/keywords/macro?persona=${selPersona.name}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if(data.success) {
          setMacrosData(data.data.contents);
          setStep(2);
        }
      });
    } 
    else if (step === 2 && selMacro) {
      // STEP 3으로 넘어가면서 선택한 중분류의 소분류(Specific) 조회
      fetch(`${API_BASE}/api/users/keywords/specific?macroId=${selMacro.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(data => {
        if(data.success) {
          setSpecificsData(data.data.contents);
          setStep(3);
        }
      });
    }
    else if (step === 3 && selSpecifics.size > 0) {
      // 가입 완료 (온보딩 데이터 POST 전송)
      submitOnboarding();
    }
  };

  // [API] 온보딩 데이터 최종 전송
  const submitOnboarding = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/users/onboarding`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          personas: [selPersona.name], // 명세서 요구 규격
          interest: {
            macro_keyword_id: selMacro.id, // 명세서 요구 규격
            specific_keyword_ids: Array.from(selSpecifics) // Array로 변환하여 전송
          }
        })
      });

      const data = await response.json();
      if (response.status === 202 || data.success) {
        // 비동기 처리 성공 -> 화면 로딩 상태 유지 후 완료 처리
      } else {
        alert(data.message || "온보딩 저장 중 오류가 발생했습니다.");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("온보딩 제출 에러:", error);
      setIsLoading(false);
    }
  };

  // 소분류 토글 함수 (최대 6개)
  const toggleSpecific = (id) => {
    setSelSpecifics(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else if (next.size < 6) next.add(id);
      return next;
    });
  };

  // 버튼 활성화 조건
  const canNext = (step === 1 && selPersona) || (step === 2 && selMacro) || (step === 3 && selSpecifics.size > 0);

  // 라우팅 처리
  if (!token) return <LoginPage />;
  
  if (isLoading) {
    const selectedWords = specificsData.filter(s => selSpecifics.has(s.id)).map(s => s.word);
    return <LoadingPage selectedWords={selectedWords} onFinish={() => { 
      localStorage.setItem("onboardingComplete", "true"); 
      setIsCompleted("true"); 
      setIsLoading(false); 
    }} />;
  }

  // 🌟 메인 화면 연동 로직 (현재 주석 처리됨)
  /*
  if (isCompleted) {
    return (
      <div style={{padding: 40}}>
        <h1>메인 그래프 화면 (개발 예정)</h1>
      </div>
    );
  }
  */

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
        {step === 1 ? "분야 선택 (1개)" : step === 2 ? "주제 선택 (1개)" : "키워드 선택 (최대 6개)"}
      </h1>
      
      {/* 메인 선택 리스트 본문 */}
      <div style={{ paddingBottom: 120 }}>
        
        {/* STEP 1. 페르소나 선택 */}
        {step === 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {personasData.map(p => (
              <SelectCard 
                key={p.name} 
                title={p.description} 
                selected={selPersona?.name === p.name} 
                onClick={() => setSelPersona(p)} 
              />
            ))}
          </div>
        )}
        
        {/* STEP 2. 중분류(Macro) 선택 */}
        {step === 2 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {macrosData.map(m => (
              <SelectCard 
                key={m.id} 
                title={m.word} 
                selected={selMacro?.id === m.id} 
                onClick={() => setSelMacro(m)} 
              />
            ))}
          </div>
        )}
        
        {/* STEP 3. 소분류(Specific) 선택 */}
        {step === 3 && selMacro && (
          <div style={{ marginBottom: 28 }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, color: PALETTE.text, marginBottom: 12, paddingLeft: 4, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: PALETTE.accent }}>●</span> {selMacro.word} <span style={{ fontSize: 12, fontWeight: 500, color: PALETTE.textSub }}>(최대 6개)</span>
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {specificsData.map(s => (
                <SelectCard 
                  key={s.id} 
                  title={s.word} 
                  selected={selSpecifics.has(s.id)} 
                  onClick={() => toggleSpecific(s.id)} 
                  badge={selSpecifics.has(s.id) ? Array.from(selSpecifics).indexOf(s.id) + 1 : null} 
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 하단 고정 제어 버튼 */}
      <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", width: "calc(100% - 32px)", maxWidth: "358px", display: "flex", gap: 10 }}>
        {step > 1 && (
          <button 
            onClick={() => setStep(step - 1)} 
            style={{ width: "30%", padding: 16, borderRadius: 99, border: `2px solid ${PALETTE.border}`, background: "#fff", color: PALETTE.text, fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 20px rgba(0,0,0,0.05)" }}
          >
            이전
          </button>
        )}
        <button 
          onClick={handleNextStep} 
          disabled={!canNext} 
          style={{ flex: 1, padding: 16, borderRadius: 99, border: "none", background: canNext ? PALETTE.accent : "#C8C4BE", color: "#fff", fontWeight: 700, cursor: canNext ? "pointer" : "default", boxShadow: "0 8px 20px rgba(0,0,0,0.1)" }}
        >
          {step === 3 ? "가입 완료" : "다음 단계로"}
        </button>
      </div>

    </div>
  );
}