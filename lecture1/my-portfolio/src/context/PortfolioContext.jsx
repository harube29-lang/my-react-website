import { createContext, useContext, useState, useMemo, useCallback } from 'react'
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiFigma,
  SiVuedotjs, SiTypescript, SiAngular,
  SiNodedotjs, SiPython, SiGit, SiMongodb,
} from 'react-icons/si'
import { DiPhotoshop, DiIllustrator } from 'react-icons/di'
import { LuSparkles } from 'react-icons/lu'
import profileImg from '../assets/profile.png'

/* ════════════════════════════════════════
   카테고리 색상 (외부에서도 사용)
════════════════════════════════════════ */
export const CATEGORY_COLORS = {
  Frontend:  '#3B82F6',
  Framework: '#8B5CF6',
  Design:    '#EC4899',
  Backend:   '#10B981',
  Tool:      '#F59E0B',
  AI:        '#7C3AED',
}

/* ════════════════════════════════════════
   기본 스킬 (5종)
════════════════════════════════════════ */
const DEFAULT_SKILLS = [
  { id: 1, Icon: SiHtml5,       name: 'HTML',        level: 65, category: 'Frontend',  desc: '웹 페이지 구조를 정의하는 마크업 언어', use: '시맨틱 마크업으로 웹 페이지 구조 작성' },
  { id: 2, Icon: SiCss,         name: 'CSS',         level: 65, category: 'Frontend',  desc: '시각적 스타일링과 반응형 레이아웃 구현', use: '반응형 레이아웃과 스타일링 구현' },
  { id: 3, Icon: SiJavascript,  name: 'JavaScript',  level: 35, category: 'Frontend',  desc: '동적 인터랙션과 비동기 처리 구현', use: '기본적인 화면 인터랙션 구현' },
  { id: 4, Icon: SiReact,       name: 'React',       level: 40, category: 'Framework', desc: '컴포넌트 기반 SPA 개발', use: '이 포트폴리오 사이트를 직접 기획·제작' },
  { id: 5, Icon: SiFigma,       name: 'Figma',       level: 75, category: 'Design',    desc: 'UI/UX 디자인 및 프로토타이핑 툴', use: '웹사이트·상세페이지 시안 설계와 화면 디자인' },
  { id: 6, Icon: DiPhotoshop,   name: 'Photoshop',   level: 75, category: 'Design',    desc: '이미지 보정 및 그래픽 편집 툴', use: '이미지 보정·합성, 배너·상세페이지 비주얼 제작' },
  { id: 7, Icon: DiIllustrator, name: 'Illustrator', level: 75, category: 'Design',    desc: '벡터 기반 그래픽 및 아이콘 제작 툴', use: '아이콘·로고 등 벡터 그래픽 제작' },
  { id: 8, Icon: LuSparkles,    name: '바이브 코딩', level: 50, category: 'AI',        desc: 'AI와 대화하며 코드를 만드는 개발 방식', use: 'AI와 대화하며 기획부터 배포까지 웹사이트 구현 (OTT사이트 작업물 제작, 현재 포트폴리오 제작)' },
]

/* ════════════════════════════════════════
   추가 스킬 풀 (스킬 추가 버튼에서 사용)
════════════════════════════════════════ */
export const EXTRA_SKILLS = [
  { id: 11, Icon: SiVuedotjs,   name: 'Vue.js',     level: 40, category: 'Frontend',  desc: '점진적 채택이 가능한 JavaScript 프레임워크' },
  { id: 12, Icon: SiTypescript, name: 'TypeScript', level: 45, category: 'Frontend',  desc: '정적 타입을 지원하는 JavaScript 슈퍼셋' },
  { id: 13, Icon: SiAngular,    name: 'Angular',    level: 30, category: 'Frontend',  desc: 'Google이 개발한 TypeScript 기반 프레임워크' },
  { id: 14, Icon: SiNodedotjs,  name: 'Node.js',    level: 40, category: 'Backend',   desc: '서버사이드 JavaScript 런타임 환경' },
  { id: 15, Icon: SiPython,     name: 'Python',     level: 35, category: 'Backend',   desc: '데이터 분석 및 백엔드 개발 언어' },
  { id: 16, Icon: SiGit,        name: 'Git',        level: 65, category: 'Tool',      desc: '버전 관리 및 팀 협업 도구' },
  { id: 17, Icon: SiMongodb,    name: 'MongoDB',    level: 35, category: 'Tool',      desc: 'NoSQL 기반 도큐먼트 데이터베이스' },
]

/* ════════════════════════════════════════
   기본 정보
════════════════════════════════════════ */
export const BASIC_INFO = {
  name:      '황혜경',
  education: '동명대학교',
  major:     '산업디자인전공',
  experience:'신입',
  role:      '웹 · UX/UI 디자이너',
  photo:     profileImg,
}

/* ════════════════════════════════════════
   About 섹션 (showInHome 플래그 포함)
════════════════════════════════════════ */
export const DEFAULT_SECTIONS = [
  {
    id: 'dev-story',
    title: '나의 디자인 스토리',
    showInHome: true,
    /* 홈 화면 About Me 에 보이는 문구 (없으면 content 첫 단락을 요약) */
    homeSummary:
      '불필요한 것을 덜어내고 정보를 정리하면 사용자는 덜 지칩니다.\n이 한 가지 원칙에서 출발해 웹사이트, 상세페이지, 카드뉴스까지\n보는 사람이 원하는 정보에 쉽게 닿는 디자인을 합니다.',
    content: [
      '전직을 고민하던 중, 디자인 수정 과정과 피드백을 다룬 영상을 보게 되었습니다. 불필요한 요소를 덜어내고 정보 구조를 다시 정리하는 것만으로 사용자의 피로도가 줄어드는 과정을 보며, 디자인이 보기 좋은 것을 넘어 문제를 해결하는 일이라는 것을 알게 되었습니다. 이 관점을 바탕으로 지금은 웹사이트 리디자인부터 상세페이지, 카드뉴스까지 보는 사람이 원하는 정보에 쉽게 닿는 디자인을 하고 있습니다.',
    ],
  },
  {
    id: 'philosophy',
    title: '디자인 철학',
    showInHome: true,
    content: [
      '미적 완성도만큼이나 **사용자가 디자인을 어떻게 경험하는지**를 중요하게 생각합니다. 평소 앱을 사용하면서 불편하거나 비효율적인 흐름을 발견하면 자연스럽게 개선할 부분을 고민하곤 합니다.',
      '이러한 관심은 디자인을 할 때도 이어져, 특정한 시각적 표현에 치우치기보다 **다양한 사용자가 직관적으로 이해하고 편리하게 이용할 수 있는지**를 먼저 살펴봅니다.',
      '결국 좋은 디자인은 **심미성과 사용성의 균형**을 바탕으로, 누구나 자연스럽고 일관된 경험을 할 수 있도록 만드는 것이라고 생각합니다.',
    ],
  },
  {
    id: 'awards',
    title: '수상 및 활동',
    showInHome: false,
    groups: [
      {
        label: '교육',
        items: [
          { year: '2026.02 – 2026.07', text: 'SBS아카데미 웹디자인 개발 양성과정 수료' },
        ],
      },
      {
        label: '수상',
        items: [
          { year: '2013', text: 'D2B 디자인 페어 공모전 입선' },
          { year: '2014', text: 'D2B 디자인 페어 공모전 입선' },
        ],
      },
      {
        label: '활동',
        items: [
          { year: '2015', text: 'D2B 디자인페어 홍보 서포터즈 (3개월)' },
        ],
      },
    ],
  },
]

/* **bold** 마커 제거 (순수 텍스트) */
const stripMarkers = (text) => text.replace(/\*\*(.*?)\*\*/g, '$1')

/* ════════════════════════════════════════
   Context
════════════════════════════════════════ */
const PortfolioContext = createContext(null)

export const PortfolioProvider = ({ children }) => {
  const [skills,   setSkills]   = useState(DEFAULT_SKILLS)
  const [sections, setSections] = useState(DEFAULT_SECTIONS)

  /* 스킬 추가 / 제거 / 레벨 변경 */
  const addSkill = useCallback((skill) => {
    setSkills(prev => prev.some(s => s.id === skill.id) ? prev : [...prev, skill])
  }, [])

  const removeSkill = useCallback((id) => {
    setSkills(prev => prev.filter(s => s.id !== id))
  }, [])

  const updateSkillLevel = useCallback((id, level) => {
    setSkills(prev => prev.map(s => s.id === id ? { ...s, level: Math.min(100, Math.max(5, level)) } : s))
  }, [])

  /* 섹션 부분 업데이트 (showInHome 토글 등) */
  const updateSection = useCallback((id, patch) => {
    setSections(prev => prev.map(s => s.id === id ? { ...s, ...patch } : s))
  }, [])

  /* 숙련도 내림차순 상위 4개 — 홈 스킬 섹션 연동용 */
  const topSkills = useMemo(
    () => [...skills].sort((a, b) => b.level - a.level).slice(0, 4),
    [skills]
  )

  /* 홈 탭용 통합 데이터
     - homeContent : showInHome 섹션의 첫 단락을 160자 요약
     - topSkills   : 숙련도 상위 4개
     - basicInfo   : 기본 프로필 정보
  */
  const homeData = useMemo(() => {
    const homeContent = sections
      .filter(s => s.showInHome)
      .map(s => {
        const raw = Array.isArray(s.content) ? s.content[0] : s.content
        const plain = stripMarkers(raw)
        return {
          id:      s.id,
          title:   s.title,
          summary: s.homeSummary ?? (plain.length > 160 ? plain.slice(0, 160) + '…' : plain),
        }
      })
    return { homeContent, topSkills, basicInfo: BASIC_INFO }
  }, [sections, topSkills])

  const value = useMemo(
    () => ({ skills, sections, addSkill, removeSkill, updateSkillLevel, updateSection, topSkills, homeData }),
    [skills, sections, addSkill, removeSkill, updateSkillLevel, updateSection, topSkills, homeData]
  )

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  )
}

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio는 PortfolioProvider 내부에서 사용해야 합니다')
  return ctx
}
