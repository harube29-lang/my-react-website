import thumbNetflix  from '../assets/thumb_netflix.jpg'
import thumbArvee    from '../assets/thumb_arvee.png'

import detailArveeBody from '../assets/detail_arvee_body.webp'

/* 파리크라상 — 파일 번호 순서대로 */
import workParisFull1     from '../assets/work_paris_full_1.webp'
import workParisFull2     from '../assets/work_paris_full_2.webp'

import workHospitalRenewal from '../assets/work_hospital_renewal.webp'
import workArchiveFull     from '../assets/work_archive_full.webp'
import workNatuurRenewal   from '../assets/work_natuur_renewal.webp'
import workCotieRenewal    from '../assets/work_cotie_renewal.webp'

/* 작업 파일 맨 위 타이틀 섹션 — 썸네일 + 상세 페이지 첫 화면 */
import heroArchive  from '../assets/hero_archive.webp'
import heroNatuur   from '../assets/hero_natuur.webp'
import heroHospital from '../assets/hero_uuh.webp'
import heroCotie    from '../assets/hero_cotie.webp'
import heroParis    from '../assets/hero_paris.webp'
import heroArvee    from '../assets/hero_arvee.webp'

/* 카드뉴스 */
import cardTmt1 from '../assets/card_tmt_1.webp'
import bannerBungeo from '../assets/banner_bungeo.webp'
import bannerJeju from '../assets/banner_jeju.webp'
import bannerSafetyHook from '../assets/banner_safety_hook.webp'
import safetyEdu1 from '../assets/safety_edu_1.webp'
import safetyEdu2 from '../assets/safety_edu_2.webp'
import safetyEdu3 from '../assets/safety_edu_3.webp'
import cardTmt2 from '../assets/card_tmt_2.webp'
import cardTmt3 from '../assets/card_tmt_3.webp'
import cardYangji1 from '../assets/card_yangji_1.webp'
import cardYangji2 from '../assets/card_yangji_2.webp'
import cardYangji3 from '../assets/card_yangji_3.webp'
import cardYangji4 from '../assets/card_yangji_4.webp'
import cardHealth1 from '../assets/card_health_1.webp'
import cardHealth2 from '../assets/card_health_2.webp'
import cardHealth3 from '../assets/card_health_3.webp'
import cardHealth4 from '../assets/card_health_4.webp'

/* 상세페이지 */
import heroHani from '../assets/hero_hani.webp'
import thumbHani from '../assets/thumb_hani.webp'
import workHani from '../assets/work_hani.webp'

/* ── 카테고리 스타일 ── */
export const CATEGORY_STYLES = {
  'WEB DESIGN':     { color: '#6B7280', bg: 'rgba(107,114,128,0.08)' },
  'MOBILE DESIGN':  { color: '#0D9488', bg: 'rgba(13,148,136,0.08)' },
  'AI VIBE CODING': { color: '#7C3AED', bg: 'rgba(124,58,237,0.09)' },
  'DETAIL PAGE':    { color: '#16A34A', bg: 'rgba(22,163,74,0.08)' },
  'CARD NEWS':      { color: '#E11D48', bg: 'rgba(225,29,72,0.08)' },
  'BANNER':         { color: '#B45309', bg: 'rgba(180,83,9,0.08)' },
  'SAFETY CAMPAIGN': { color: '#1D4ED8', bg: 'rgba(29,78,216,0.08)' },
}
export const CATEGORY_ORDER = ['WEB DESIGN', 'SAFETY CAMPAIGN', 'DETAIL PAGE', 'CARD NEWS', 'BANNER', 'MOBILE DESIGN', 'AI VIBE CODING']

/* 작업물 페이지 상단 카테고리 버튼 이름 */
export const CATEGORY_LABELS = {
  'WEB DESIGN':     '웹디자인',
  'DETAIL PAGE':    '상세페이지',
  'CARD NEWS':      '카드뉴스',
  'BANNER':         '배너',
  'SAFETY CAMPAIGN': '안전교육자료',
  'MOBILE DESIGN':  '모바일디자인',
  'AI VIBE CODING': '바이브 코딩',
}

/* ── 프로젝트 데이터
   slug        : 상세 페이지 주소 (/projects/:slug)
   workImages  : 상세 페이지 '결과물' 영역에 위에서부터 차례로 표시
   hero        : 상세 페이지 첫 화면 — 작업 파일 맨 위 부분을 그대로 / heroSize : 그 원본 크기 [w, h]
   detailImage : 상세 페이지 '작업과정' 영역에 표시
── */
/* hidden: true 인 작업물은 사이트에서 잠시 숨김 (목록·상세·이전/다음 모두) */
const ALL_PROJECTS = [
  {
    id: 1,
    slug: 'archive-coffee',
    title: '아카이브 커피',
    category: 'WEB DESIGN',
    badge: '자체제작',
    description:
      '원두 구매 및 납품 신청, 맞춤 컨설팅 문의 과정을 직관적인 동선으로 구현한 커피 비즈니스 사이트를 자체 제작해봤습니다.',
    thumbnail: heroArchive,
    hero: heroArchive,
    heroSize: [1920, 1114],
    workImages: [
      { src: workArchiveFull, size: [1920, 12106] },
    ],
    siteUrl: '',
  },
  {
    id: 2,
    slug: 'paris-croissant',
    title: '파리크라상',
    category: 'WEB DESIGN',
    badge: '리디자인',
    description:
      '업데이트가 오래되지 않았던 파리크라상 웹사이트를 2026년 트렌드에 맞춰 리디자인했습니다. 브랜드 컬러는 유지하고, 여백과 카드 UI를 재구성하여 보다 깔끔하고 직관적인 사용자 경험을 제공하도록 개선했습니다.',
    thumbnail: heroParis,
    hero: heroParis,
    heroSize: [1920, 1114],
    workImages: [
      { src: workParisFull1, size: [1920, 10150] },
      { src: workParisFull2, size: [1920, 10149] },
    ],
    siteUrl: 'https://pariscroissantorder.com/?NaPm=ct%3Dmtx5tqve%7Cci%3DER53e2ead2%2Dadfc%2D11f1%2Da9b8%2D6e3ae24fc82e%7Ctr%3Dbrnd%7Chk%3Dca62ee4eb5828d8b1dea8343e805e71e5f25f704%7Cnacn%3DdApsB0w7fawmA',
  },
  {
    id: 3,
    slug: 'natuur',
    title: '나뚜루',
    category: 'WEB DESIGN',
    badge: '리디자인',
    description:
      '스토어 중심 판매 구조에서 벗어나 브랜드 스토리를 전달하고자 여백과 자연 친화적 감성을 담은 웹사이트를 새롭게 기획했습니다. 기존의 올드한 디자인을 개선하고 따뜻하고 여유로운 레이아웃을 적용해 편안한 사용자 경험을 제공합니다.',
    thumbnail: heroNatuur,
    hero: heroNatuur,
    heroSize: [1920, 1114],
    workImages: [
      { src: workNatuurRenewal, size: [1920, 10265] },
    ],
    siteUrl: '',
  },
  {
    id: 4,
    slug: 'uuh',
    title: '울산대학교병원',
    category: 'WEB DESIGN',
    badge: '리디자인',
    description:
      '지역 유일 상급종합병원의 전문성과 첨단 의료 기술을 사용자 중심의 간결하고 정돈된 인터페이스로 재구성한 웹 리디자인 프로젝트입니다. 환자들이 복잡한 절차 없이 빠르게 진료 정보와 예약 시스템을 이용할 수 있도록 UX/UI를 개선했습니다.',
    thumbnail: heroHospital,
    hero: heroHospital,
    heroSize: [1920, 1114],
    workImages: [
      { src: workHospitalRenewal, size: [1600, 5137] },
    ],
    siteUrl: 'https://www.uuh.ulsan.kr/kr/',
  },
  {
    id: 7,
    slug: 'cotie-shop',
    title: '꼬띠샵',
    category: 'WEB DESIGN',
    badge: '리디자인',
    description:
      '제품 정보와 구매 기능이 한 화면에 섞여 있던 반려견 의류 상세페이지를, 보호자가 제품의 장점과 사이즈를 한눈에 확인하도록 흐름과 정보 구조를 재설계했습니다.',
    thumbnail: heroCotie,
    hero: heroCotie,
    heroSize: [1920, 1114],
    workImages: [
      { src: workCotieRenewal, size: [1600, 6596] },
    ],
    siteUrl: '',
  },
  {
    id: 5,
    slug: 'netflix-ott',
    title: '넷플릭스st OTT',
    category: 'AI VIBE CODING',
    badge: '자체제작',
    description:
      '넷플릭스를 벤치마킹해 OTT 콘텐츠 소개 랜딩페이지를 직접 기획하고 제작했습니다. 다크 테마 기반의 몰입감 있는 히어로 배너와 카테고리별 콘텐츠 탐색 구조로, 실제 OTT 서비스와 가까운 사용자 경험을 구현하는 데 집중했습니다.',
    thumbnail: thumbNetflix,
    hero: thumbNetflix,
    heroSize: [1023, 675],
    siteUrl: 'https://harube29-lang.github.io/home-ott/',
    siteLabel: '사이트 바로가기',
  },
  {
    id: 6,
    slug: 'arvee',
    hidden: true,
    title: '아르베 (ARVÉE)',
    category: 'MOBILE DESIGN',
    badge: '자체제작',
    description:
      '전시·팝업 정보를 한눈에 탐색할 수 있는 모바일 앱 UI를 기획하고 디자인했습니다. 감성적인 이미지 중심의 배너와 카드형 리스트 구성으로, 사용자가 원하는 전시·팝업 정보를 직관적으로 찾을 수 있도록 설계했습니다.',
    thumbnail: thumbArvee,
    hero: heroArvee,
    heroSize: [845, 595],
    heroBg: '#3E413E',
    detailImage: detailArveeBody,
    detailImageSize: [845, 3570],
    siteUrl: '',
  },
  {
    id: 8,
    slug: 'tmt-pizza',
    title: '티엠티피자 시그니처 배너',
    category: 'CARD NEWS',
    thumbnail: cardTmt1,
    workImages: [
      { src: cardTmt1, size: [1080, 1350] },
      { src: cardTmt2, size: [1080, 1350] },
      { src: cardTmt3, size: [1080, 1350] },
    ],
    siteUrl: '',
  },
  {
    id: 9,
    slug: 'yangji-clinic',
    title: '양지한의원 카드뉴스',
    category: 'CARD NEWS',
    thumbnail: cardYangji1,
    workImages: [
      { src: cardYangji1, size: [1080, 1080] },
      { src: cardYangji2, size: [1080, 1080] },
      { src: cardYangji3, size: [1080, 1080] },
      { src: cardYangji4, size: [1080, 1080] },
    ],
    siteUrl: '',
  },
  {
    id: 10,
    slug: 'health-guide',
    title: '환절기 건강관리백서',
    category: 'CARD NEWS',
    thumbnail: cardHealth1,
    workImages: [
      { src: cardHealth1, size: [1080, 1080] },
      { src: cardHealth2, size: [1080, 1080] },
      { src: cardHealth3, size: [1080, 1080] },
      { src: cardHealth4, size: [1080, 1080] },
    ],
    siteUrl: '',
  },
  {
    id: 11,
    slug: 'hani-orchard',
    title: '하니네 과수원',
    category: 'DETAIL PAGE',
    thumbnail: thumbHani,
    hero: heroHani,
    /* 900px 폭 디자인 — 선명하게 1600px 로 만들고 화면에는 원래 폭(900)으로 */
    heroSize: [900, 595],
    workImages: [
      { src: workHani, size: [900, 7652] },
    ],
    siteUrl: '',
  },
  {
    id: 12,
    slug: 'bungeo-banner',
    title: '붕어빵 배너',
    category: 'BANNER',
    thumbnail: bannerBungeo,
    /* 배너는 여백 없이 배너 비율 그대로 썸네일 */
    thumbSize: [1920, 650],
    workImages: [
      { src: bannerBungeo, size: [1920, 650] },
    ],
    siteUrl: '',
  },
  {
    id: 13,
    slug: 'jeju-tangerine-banner',
    title: '제주감귤 배너',
    category: 'BANNER',
    thumbnail: bannerJeju,
    thumbSize: [1920, 650],
    workImages: [
      { src: bannerJeju, size: [1920, 650] },
    ],
    siteUrl: '',
  },
  {
    id: 14,
    slug: 'safety-hook-banner',
    title: '안전교육 - 안전고리 배너',
    category: 'SAFETY CAMPAIGN',
    thumbnail: bannerSafetyHook,
    thumbSize: [4500, 900],
    workImages: [
      { src: bannerSafetyHook, size: [4500, 900] },
    ],
    siteUrl: '',
  },
  {
    id: 15,
    slug: 'safety-confined-space',
    title: '안전교육 - 밀폐공간',
    category: 'SAFETY CAMPAIGN',
    thumbnail: safetyEdu1,
    thumbSize: [1920, 1080],
    /* 안전교육 자료 1 → 2 → 3 순서 */
    workImages: [
      { src: safetyEdu1, size: [1920, 1080] },
      { src: safetyEdu2, size: [1920, 1080] },
      { src: safetyEdu3, size: [1920, 1080] },
    ],
    siteUrl: '',
  },
]

export const PROJECTS = ALL_PROJECTS.filter(p => !p.hidden)

export const getProjectBySlug = slug => PROJECTS.find(p => p.slug === slug)
