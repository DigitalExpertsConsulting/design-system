/* global React */
/* DEX Marketing UI Kit — STRICT 5-size type scale
   --t-eyebrow  : 12 / 600 / caps   (eyebrows, micro labels)
   --t-meta     : 14 / 400          (body small, footer, metadata)
   --t-body     : 16 / 400          (body)
   --t-h2       : 24 / 700          (subsection title, card title, button)
   --t-h1       : 56 / 700          (page title)
*/

const Type = {
  eyebrow: { fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-fg-brand)' },
  meta:    { fontSize: 14, fontWeight: 400, lineHeight: 1.6, color: 'var(--color-fg-tertiary)' },
  body:    { fontSize: 16, fontWeight: 400, lineHeight: 1.6, color: 'var(--color-fg-secondary)' },
  h2:      { fontSize: 24, fontWeight: 700, lineHeight: 1.3, color: 'var(--color-fg-primary)', letterSpacing: '-0.01em' },
  h1:      { fontSize: 56, fontWeight: 700, lineHeight: 1.15, color: 'var(--color-fg-primary)', letterSpacing: '-0.02em' },
};

window.Type = Type;


/* global React, Type */

function Header({ active, onNavigate }) {
  const items = ['Home', 'About DEX', 'Solutions', 'Services', 'Contents'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--color-border-default)',
      height: 64, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 40,
    }}>
      <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Home'); }} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
        <img src="../../assets/dexconsulting_logo_b.svg" alt="DEX Consulting" style={{ height: 32 }} />
      </a>
      <nav style={{ display: 'flex', gap: 28 }}>
        {items.map(i => (
          <a key={i} href="#" onClick={(e) => { e.preventDefault(); onNavigate(i); }}
             style={{
               ...Type.meta,
               fontWeight: active === i ? 600 : 500,
               color: active === i ? 'var(--color-fg-brand)' : 'var(--color-fg-secondary)',
               textDecoration: 'none',
               borderBottom: active === i ? '2px solid var(--color-fg-brand)' : '2px solid transparent',
               padding: '21px 0',
               whiteSpace: 'nowrap',
             }}>
            {i}
          </a>
        ))}
      </nav>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center' }}>
        <a href="#" style={{ ...Type.meta, color: 'var(--color-fg-tertiary)', textDecoration: 'none', whiteSpace: 'nowrap' }}>로그인</a>
        <button onClick={() => onNavigate('Contact')} style={{
          background: 'var(--color-bg-brand)', color: 'var(--color-fg-on-brand)', border: 0,
          padding: '9px 18px', borderRadius: 10,
          fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
          whiteSpace: 'nowrap',
        }}>
          DEX 문의하기
        </button>
      </div>
    </header>
  );
}
window.Header = Header;


/* global React, Type */

function Hero({ onCTA }) {
  return (
    <section style={{
      background: 'var(--gradient-hero)',
      padding: '96px 40px 80px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 64, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span style={Type.eyebrow}>Microsoft Solutions Partner</span>
          <h1 style={{ ...Type.h1, margin: 0, wordBreak: 'keep-all' }}>
            기업용 AI 솔루션,<br />디지털 전환의 파트너
          </h1>
          <p style={{ ...Type.body, margin: 0, maxWidth: 540, wordBreak: 'keep-all' }}>
            DEX Consulting은 Microsoft Azure Data&AI, Infrastructure, Digital App Innovation
            핵심 3개 영역의 Solutions Partner 인증을 획득하여 전문성을 입증하였습니다.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
            <button onClick={onCTA} style={{
              background: 'var(--gradient-cta)', color: 'var(--color-fg-on-brand)', border: 0,
              padding: '14px 26px', borderRadius: 10,
              fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              whiteSpace: 'nowrap',
            }}>
              DEX 문의하기
            </button>
            <button style={{
              background: 'var(--color-bg-elevated)', color: 'var(--color-fg-secondary)',
              border: '1px solid var(--color-border-strong)',
              padding: '14px 26px', borderRadius: 10,
              fontSize: 16, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              whiteSpace: 'nowrap',
            }}>
              회사소개 보기
            </button>
          </div>
        </div>
        <div style={{
          background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)',
          borderRadius: 20, padding: 32, boxShadow: 'var(--shadow-md)',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          <div style={Type.eyebrow}>인증 영역</div>
          {['Azure Data & AI', 'Infrastructure', 'Digital App Innovation'].map(n => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: '1px solid var(--color-border-default)' }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--brand-600)' }} />
              <span style={{ ...Type.h2, fontSize: 16, fontWeight: 600, color: 'var(--color-fg-primary)', margin: 0, whiteSpace: 'nowrap' }}>{n}</span>
            </div>
          ))}
          <p style={{ ...Type.meta, margin: '8px 0 0' }}>※ 공식 Microsoft Solutions Partner 배지는 Partner Center에서 인증 후 다운로드한 원본을 사용합니다.</p>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;


/* global React, Type */

function SolutionsGrid({ onSelect }) {
  const solutions = [
    { name: 'DIAGPT', tagline: '내부 데이터로 학습된 DEX Custom 생성형 AI ChatBot' },
    { name: 'DADAM',  tagline: '글로벌 회의 환경에 최적화된 차세대 AI 회의록 솔루션' },
    { name: 'DARUDA', tagline: '다양한 원본 문서 레이아웃 그대로 비교 조회' },
  ];
  return (
    <section style={{ padding: '96px 40px', background: 'var(--color-bg-elevated)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={Type.eyebrow}>DEX AI Solutions</span>
          <h2 style={{ ...Type.h1, fontSize: 56, margin: '12px 0 0' }}>자체 솔루션</h2>
          <p style={{ ...Type.meta, margin: '12px 0 0' }}>아이콘을 클릭하시면 해당 서비스 페이지로 이동합니다.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {solutions.map(s => (
            <button key={s.name} onClick={() => onSelect && onSelect(s.name)} style={{
              background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)',
              borderRadius: 20, padding: 32,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
              textAlign: 'center', cursor: 'pointer',
              boxShadow: 'var(--shadow-sm)', transition: 'all 200ms var(--ease-standard)',
              fontFamily: 'inherit',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}>
              <img src={`../../assets/dex_${s.name}.svg`} alt={s.name} style={{ width: 96, height: 96 }} />
              <div style={{ ...Type.h2, letterSpacing: '0.5px' }}>{s.name}</div>
              <div style={{ ...Type.meta, color: 'var(--color-fg-secondary)' }}>{s.tagline}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
window.SolutionsGrid = SolutionsGrid;


/* global React, Type */

function ServicesGrid() {
  const services = [
    { file: 'ms_PowerPlatform',  name: 'Power Platform',   tagline: '비즈니스 자동화·앱·분석 통합 플랫폼' },
    { file: 'ms_PowerApps',      name: 'Power Apps',       tagline: '쉽고 빠른 업무용 앱 제작' },
    { file: 'ms_PowerAutomate',  name: 'Power Automate',   tagline: '쉽고 빠른 업무 자동화' },
    { file: 'ms_PowerPages',     name: 'Power Pages',      tagline: '쉽고 빠른 Enterprise급 웹사이트 제작' },
    { file: 'ms_CopilotStudio',  name: 'Copilot Studio',   tagline: 'work flow가 탑재된 챗봇' },
    { file: 'ms_Dataverse',      name: 'Dataverse',        tagline: '비즈니스 데이터 통합 저장소' },
    { file: 'ms_AIBuilder',      name: 'AI Builder',       tagline: '코드 없는 AI 모델 제작' },
    { file: 'ms_Agent365',       name: 'Agent 365',        tagline: 'Microsoft 365 기반 AI 에이전트' },
  ];
  return (
    <section style={{ padding: '96px 40px', background: 'var(--color-bg-subtle)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={Type.eyebrow}>Services</span>
          <h2 style={{ ...Type.h1, fontSize: 56, margin: '12px 0 0' }}>Microsoft 기반 컨설팅</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {services.map(s => (
            <div key={s.file} style={{
              background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border-default)',
              borderRadius: 14, padding: 24,
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12,
              boxShadow: 'var(--shadow-xs)', transition: 'all 200ms var(--ease-standard)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-xs)'; }}>
              <img src={`../../assets/${s.file}.svg`} alt={s.name} style={{ width: 56, height: 56 }} />
              <div style={{ ...Type.h2, fontSize: 16, fontWeight: 700, color: 'var(--color-fg-primary)', wordBreak: 'keep-all', whiteSpace: 'nowrap' }}>{s.name}</div>
              <div style={{ ...Type.meta, color: 'var(--color-fg-tertiary)', wordBreak: 'keep-all' }}>{s.tagline}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
window.ServicesGrid = ServicesGrid;


/* global React, Type */
const { useState: useStateCF } = React;

function ContactForm({ onSubmitted }) {
  const [type, setType] = useStateCF('AI');
  const [agreed, setAgreed] = useStateCF(false);
  const [submitted, setSubmitted] = useStateCF(false);
  const types = ['AI', 'Power Platform', '기업교육', 'CRM (Dynamics 365)'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
    onSubmitted && onSubmitted();
  };

  if (submitted) {
    return (
      <section style={{ padding: '96px 40px', background: 'var(--color-bg-subtle)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', background: 'var(--color-bg-elevated)', padding: 56, borderRadius: 20, textAlign: 'center', boxShadow: 'var(--shadow-md)' }}>
          <div style={{ width: 64, height: 64, borderRadius: 999, background: 'var(--success-100)', color: 'var(--success-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 28 }}>✓</div>
          <h3 style={{ ...Type.h2, margin: 0 }}>문의가 접수되었습니다</h3>
          <p style={{ ...Type.body, margin: '12px 0 0' }}>확인 후 빠른 시간 내 답변 드리겠습니다.</p>
        </div>
      </section>
    );
  }

  const inputStyle = {
    width: '100%', padding: '11px 14px', border: '1px solid var(--color-border-strong)',
    borderRadius: 10, fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box',
    color: 'var(--color-fg-primary)', background: 'var(--color-bg-elevated)',
  };
  const labelStyle = { fontSize: 14, fontWeight: 600, color: 'var(--color-fg-primary)', display: 'block', marginBottom: 6 };

  return (
    <section style={{ padding: '96px 40px', background: 'var(--color-bg-subtle)' }} id="contact">
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span style={Type.eyebrow}>Contact</span>
          <h2 style={{ ...Type.h1, fontSize: 56, margin: '12px 0 0' }}>DEX 문의하기</h2>
          <p style={{ ...Type.body, margin: '12px 0 0' }}>아래 양식을 제출해 주시면, 확인 후 빠른 시간 내 답변 드리겠습니다.</p>
        </div>
        <form onSubmit={handleSubmit} style={{ background: 'var(--color-bg-elevated)', padding: 40, borderRadius: 20, boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div><label style={labelStyle}>성</label><input style={inputStyle} required /></div>
            <div><label style={labelStyle}>이름</label><input style={inputStyle} required /></div>
            <div><label style={labelStyle}>Email</label><input type="email" style={inputStyle} required /></div>
            <div><label style={labelStyle}>휴대폰</label><input style={inputStyle} required /></div>
            <div><label style={labelStyle}>회사명</label><input style={inputStyle} /></div>
            <div><label style={labelStyle}>직함</label><input style={inputStyle} /></div>
          </div>
          <div>
            <label style={labelStyle}>문의 유형</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {types.map(t => (
                <button key={t} type="button" onClick={() => setType(t)} style={{
                  padding: '8px 16px', borderRadius: 999,
                  border: '1px solid ' + (type === t ? 'var(--color-bg-brand)' : 'var(--color-border-strong)'),
                  background: type === t ? 'var(--color-bg-brand)' : '#fff',
                  color: type === t ? '#fff' : 'var(--color-fg-secondary)',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                  whiteSpace: 'nowrap',
                }}>{t}</button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>문의 내용</label>
            <textarea rows={5} style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }} />
          </div>
          <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', ...Type.meta, color: 'var(--color-fg-secondary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ marginTop: 4, flexShrink: 0 }} />
            <span style={{ wordBreak: 'keep-all' }}>덱스컨설팅(주) 개인정보 수집 및 이용에 동의합니다. <span style={{ color: 'var(--danger-600)', whiteSpace: 'nowrap' }}>(필수)</span></span>
          </label>
          <button type="submit" disabled={!agreed} style={{
            background: agreed ? 'var(--color-bg-brand)' : 'var(--neutral-300)',
            color: 'var(--color-fg-on-brand)', border: 0, padding: '14px 32px', borderRadius: 10,
            fontSize: 16, fontWeight: 600, cursor: agreed ? 'pointer' : 'not-allowed',
            fontFamily: 'inherit', alignSelf: 'flex-start',
            whiteSpace: 'nowrap', minWidth: 140,
          }}>제출하기</button>
        </form>
      </div>
    </section>
  );
}
window.ContactForm = ContactForm;


/* global React, Type */

function Footer() {
  return (
    <footer style={{ background: 'var(--neutral-50)', color: 'var(--color-fg-primary)', borderTop: '1px solid var(--color-border-default)', padding: '56px 40px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 48 }}>
        <div>
          <img src="../../assets/dexconsulting_logo_b.svg" alt="DEX Consulting" style={{ height: 32, marginBottom: 20 }} />
          <p style={{ ...Type.meta, color: 'var(--neutral-500)', margin: 0 }}>
            서울 종로구 경희궁길 28<br />
            (신문로2가, 동그라미재단), 4층<br />
            (우)03175 DEX CONSULTING 주식회사
          </p>
        </div>
        <div>
          <div style={{ ...Type.eyebrow, color: 'var(--neutral-400)', marginBottom: 14 }}>Contact</div>
          <div style={{ ...Type.meta, color: 'var(--neutral-600)', lineHeight: 2 }}>
            대표전화 02-552-6082<br />
            팩스 02-552-6080<br />
            윤리경영제보 070-4284-6070
          </div>
        </div>
        <div>
          <div style={{ ...Type.eyebrow, color: 'var(--neutral-400)', marginBottom: 14 }}>Follow</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['YouTube', 'LinkedIn', 'Facebook', 'Naver Blog'].map(n => (
              <a key={n} href="#" style={{ ...Type.meta, color: 'var(--neutral-600)', textDecoration: 'none' }}>{n}</a>
            ))}
          </div>
        </div>
      </div>
      <div style={{
        maxWidth: 1200, margin: '40px auto 0', paddingTop: 24,
        borderTop: '1px solid var(--neutral-200)',
        display: 'flex', justifyContent: 'space-between',
        ...Type.meta, color: 'var(--neutral-400)',
      }}>
        <span>Copyright © 2019 DEX CONSULTING. All Rights Reserved.</span>
        <a href="#" style={{ color: 'var(--neutral-500)', textDecoration: 'none' }}>개인정보처리방침</a>
      </div>
    </footer>
  );
}
window.Footer = Footer;


function LandingPage() {
  const [active, setActive] = React.useState('Home');
  return (
    <div data-screen-label="Landing">
      <Header active={active} onNavigate={setActive} />
      <Hero onCTA={() => setActive('Contact')} />
      <SolutionsGrid onSelect={() => {}} />
      <ServicesGrid />
      <ContactForm onSubmitted={() => {}} />
      <Footer />
    </div>
  );
}
window.LandingPage = LandingPage;
