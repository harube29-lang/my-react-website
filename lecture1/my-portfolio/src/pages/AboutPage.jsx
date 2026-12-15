import { useState, useCallback, memo } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import SchoolIcon      from '@mui/icons-material/School'
import WorkOutlineIcon from '@mui/icons-material/WorkOutlined'
import { LuSearch, LuCompass, LuTrendingUp } from 'react-icons/lu'
import { alpha } from '@mui/material/styles'
import {
  usePortfolio,
  CATEGORY_COLORS,
  BASIC_INFO,
} from '../context/PortfolioContext'
import { EYEBROW_SX } from '../theme'

/* ════════════════════════════════════════
   로컬 데이터
════════════════════════════════════════ */
const strengths = [
  { icon: LuSearch,    title: '섬세한 관찰력',    desc: '사용자가 어디서 막히는지 먼저 읽고, 불필요한 마찰 요소를 제거합니다.' },
  { icon: LuCompass,   title: '사용자 중심 설계',  desc: '흐름이 끊기지 않는, 누구나 쉽고 빠르게 이용할 수 있는 경험을 설계합니다.' },
  { icon: LuTrendingUp,title: '끊임없는 성장',     desc: '역량에 한계를 두지 않는 자세로 사용자 문제 해결 능력을 계속 확장합니다.' },
]

/* 툴 & 기술 묶음 — 디자인 툴을 먼저 */
const SKILL_GROUPS = [
  { label: '디자인 툴',   color: CATEGORY_COLORS.Design,   categories: ['Design'] },
  { label: '웹 퍼블리싱', color: CATEGORY_COLORS.Frontend, categories: ['Frontend', 'Framework'] },
  { label: 'AI 활용',     color: CATEGORY_COLORS.AI,       categories: ['AI'] },
]

/* ════════════════════════════════════════
   **bold** 마커 → 오렌지 강조
════════════════════════════════════════ */
const Highlight = memo(({ text }) => {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Box key={i} component="strong" sx={{ color: '#FF7A00', fontWeight: 700 }}>
            {part}
          </Box>
        ) : part
      )}
    </>
  )
})

/* ════════════════════════════════════════
   탭 패널
════════════════════════════════════════ */
const TabPanel = ({ children, value, index }) => (
  <Box
    role="tabpanel"
    id={`story-tabpanel-${index}`}
    aria-labelledby={`story-tab-${index}`}
    hidden={value !== index}
    sx={{ pt: { xs: 5, md: 6 } }}
  >
    {value === index && children}
  </Box>
)

/* ════════════════════════════════════════
   수상 및 활동 리스트 (Skills 섹션의 점+라벨 패턴 재사용)
════════════════════════════════════════ */
const AwardsList = memo(({ groups }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 5, md: 6 }, maxWidth: 560 }}>
    {groups.map((group) => (
      <Box key={group.label}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 2.5 }}>
          <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#FF7A00' }} aria-hidden="true" />
          <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: '#FF7A00', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            {group.label}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
          {group.items.map((item, i) => (
            <Box key={i} sx={{ display: 'flex', gap: 2, alignItems: 'baseline' }}>
              <Typography sx={{ fontSize: '0.9rem', fontWeight: 700, color: '#111827', minWidth: 40, whiteSpace: 'nowrap', flexShrink: 0, fontVariantNumeric: 'tabular-nums' }}>
                {item.year}
              </Typography>
              <Typography sx={{ color: '#374151', fontSize: { xs: '0.92rem', md: '1rem' }, lineHeight: 1.7, wordBreak: 'keep-all' }}>
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    ))}
  </Box>
))

/* ════════════════════════════════════════
   정보 태그
════════════════════════════════════════ */
const InfoTag = memo(({ icon: Icon, label }) => (
  <Box
    sx={{
      display: 'inline-flex', alignItems: 'center', gap: 1,
      border: '1px solid #E5E7EB', borderRadius: '6px',
      px: 1.8, py: 0.75, color: '#374151', fontSize: '0.85rem', fontWeight: 500,
    }}
  >
    <Icon sx={{ fontSize: 13, color: '#9CA3AF' }} aria-hidden="true" />
    {label}
  </Box>
))

/* ════════════════════════════════════════
   강점 아이템
════════════════════════════════════════ */
const StrengthItem = memo(({ icon: Icon, title, desc }) => (
  <Box>
    <Box sx={{ mb: 2.5 }} aria-hidden="true">
      <Icon size={26} color="#FF7A00" strokeWidth={1.5} />
    </Box>
    <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#111827', mb: 1.5, letterSpacing: '-0.02em' }}>
      {title}
    </Typography>
    <Typography sx={{ color: '#6B7280', fontSize: '0.95rem', lineHeight: 1.85 }}>
      {desc}
    </Typography>
  </Box>
))

/* ════════════════════════════════════════
   툴 카드 — 이 툴로 무엇을 하는지 한 줄
════════════════════════════════════════ */
const SkillCard = memo(({ skill }) => {
  const color = CATEGORY_COLORS[skill.category] ?? '#6B7280'
  const Icon  = skill.Icon
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.8, p: { xs: 2, md: 2.5 },
               borderRadius: 2, border: '1px solid #F3F4F6', bgcolor: '#FFFFFF' }}>
      <Box sx={{ flexShrink: 0, width: 40, height: 40, borderRadius: 1.5, bgcolor: alpha(color, 0.08),
                 display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={20} color={color} aria-hidden="true" />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: '#111827', letterSpacing: '-0.01em', mb: 0.4 }}>
          {skill.name}
        </Typography>
        <Typography sx={{ fontSize: '0.9rem', color: '#6B7280', lineHeight: 1.6, wordBreak: 'keep-all' }}>
          {skill.use ?? skill.desc}
        </Typography>
      </Box>
    </Box>
  )
})

/* ════════════════════════════════════════
   About Page
════════════════════════════════════════ */
const AboutPage = () => {
  const [tab,       setTab]       = useState(0)
  const { skills, sections } = usePortfolio()

  /* 수상 및 활동은 히어로 영역에 바로 노출 — '이야기' 탭 목록에서는 제외 */
  const awardsSection = sections.find(s => s.id === 'awards')
  const storySections = sections.filter(s => s.id !== 'awards')

  /* 툴 & 기술 묶음별로 */
  const groupedSkills = SKILL_GROUPS
    .map(g => ({ ...g, items: skills.filter(s => g.categories.includes(s.category)) }))
    .filter(g => g.items.length)

  const handleTabChange = useCallback((_, v) => setTab(v), [])


  return (
    <Box sx={{ bgcolor: '#FFFFFF', minHeight: '100vh' }}>

      {/* ── 1. 히어로 배너 ── */}
      <Box
        sx={{
          bgcolor: '#FFFFFF',
          backgroundImage: [
            'repeating-linear-gradient(rgba(255,122,0,0.12) 0 1px, transparent 1px 100%)',
            'repeating-linear-gradient(90deg, rgba(255,122,0,0.12) 0 1px, transparent 1px 100%)',
          ].join(', '),
          backgroundSize: '36px 36px',
          py: { xs: 8, sm: 12, md: 15 },
          px: { xs: 2.5, sm: 5, md: 8 },
        }}
      >
        <Box
          sx={{
            maxWidth: 1200, mx: 'auto',
            /* 모바일도 웹처럼 이름 옆에 사진 — 소개·이력은 모바일에선 아래 전체 폭 */
            display: 'grid',
            gridTemplateColumns: { xs: '1fr auto', md: '3fr 2fr' },
            gridTemplateAreas: { xs: '"head photo" "body body"', md: '"head photo" "body photo"' },
            alignItems: 'start',
            columnGap: { xs: 2, md: 8 },
          }}
        >
          {/* ── 좌측 상단: 이름 ── */}
          <Box sx={{ gridArea: 'head', minWidth: 0, alignSelf: { xs: 'center', md: 'end' } }}>
            <Typography variant="caption"
              sx={{ color: '#FF7A00', ...EYEBROW_SX, display: 'block', mb: 1 }}>
              About Me
            </Typography>
            <Typography variant="h1"
              sx={{ color: '#111827', fontSize: { xs: '2rem', sm: '3.5rem', md: '4.2rem' }, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em', mb: 1.5 }}>
              {BASIC_INFO.name}
            </Typography>
            <Typography sx={{ color: '#FF7A00', fontSize: { xs: '1rem', md: '1.1rem' }, fontWeight: 600, mb: { xs: 3.5, md: 7.5 }, letterSpacing: '-0.01em' }}>
              {BASIC_INFO.role}
            </Typography>
          </Box>

          {/* ── 좌측 하단: 소개 · 뱃지 · 이력 ── */}
          <Box sx={{ gridArea: 'body', minWidth: 0, mt: { xs: 4, md: 0 } }}>

            {/* 자기소개 */}
            <Typography sx={{ color: '#374151', fontSize: { xs: '0.95rem', md: '1.0625rem' }, lineHeight: 1.9, mb: 4, wordBreak: 'keep-all', letterSpacing: '-0.005em' }}>
              웹디자인부터 UX/UI, 상세페이지·카드뉴스까지<br />
              사용하기 쉽고 기억에 오래 남을 디자인을 만듭니다.<br />
              사용자가 불편을 느끼는 지점을 먼저 파악하고,<br />
              데이터와 공감을 바탕으로 문제를 해결하는 설계를 지향합니다.
            </Typography>

            {/* 역량 뱃지 */}
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 4.5 }}>
              {['Web Design', 'UX Research', 'UI Design', 'Prototyping', 'Editorial Design'].map(tag => (
                <Box key={tag}
                  sx={{
                    px: 1.8, py: 0.7,
                    borderRadius: '6px',
                    border: '1px solid rgba(255,122,0,0.4)',
                    color: '#FF7A00',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    bgcolor: 'rgba(255,122,0,0.04)',
                  }}>
                  {tag}
                </Box>
              ))}
            </Box>

            {/* 정보 태그 */}
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <InfoTag icon={SchoolIcon} label={`${BASIC_INFO.education} · ${BASIC_INFO.major}`} />
              <InfoTag icon={WorkOutlineIcon} label={BASIC_INFO.experience} />
            </Box>

            {/* 수상 및 활동 */}
            {awardsSection && (
              <Box sx={{ mt: 4 }}>
                <AwardsList groups={awardsSection.groups} />
              </Box>
            )}
          </Box>

          {/* ── 우측 40% — 비주얼 영역 ── */}
          <Box
            sx={{
              gridArea: 'photo',
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: { xs: 'center', md: 'center' },
              minHeight: { xs: 0, md: 400 },
            }}
          >
            {/* 배경 대형 타이포그래피 */}
            <Box
              aria-hidden="true"
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontFamily: '"Archivo Black", sans-serif',
                fontSize: { xs: '2rem', md: '6.5rem' },
                fontWeight: 900,
                color: '#FF7A00',
                opacity: 0.07,
                letterSpacing: '-0.04em',
                lineHeight: 0.9,
                userSelect: 'none',
                pointerEvents: 'none',
                zIndex: 0,
                textAlign: 'center',
                whiteSpace: 'nowrap',
              }}
            >
              HYE<br />KYOUNG
            </Box>

            {/* 프로필 이미지 */}
            <Box
              sx={{
                position: 'relative',
                zIndex: 1,
                width: { xs: 112, sm: 200, md: 323 },
                height: { xs: 138, sm: 250, md: 408 },
                borderRadius: '16px',
                overflow: 'hidden',
                border: '2px solid rgba(255,122,0,0.18)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.10), 0 4px 12px rgba(0,0,0,0.06)',
              }}
            >
              <Box
                component="img"
                src={BASIC_INFO.photo}
                alt={`${BASIC_INFO.name} 프로필 사진`}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: { xs: 'center center', md: 'top center' },
                  display: 'block',
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* ── 2. 핵심 강점 ── */}
      <Box component="section" aria-labelledby="strengths-heading"
        sx={{ bgcolor: '#FAFAFA', py: { xs: 8, sm: 12, md: 15 }, px: { xs: 2.5, sm: 5, md: 8 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Typography variant="caption" sx={{ color: '#FF7A00', ...EYEBROW_SX, display: 'block', mb: 1 }}>
            Core Strengths
          </Typography>
          <Typography id="strengths-heading" variant="h2"
            sx={{ fontSize: { xs: '1.5rem', md: '2.25rem' }, color: '#111827', fontWeight: 700, letterSpacing: '-0.03em', mb: { xs: 4, md: 7 } }}>
            나의 핵심 강점
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: { xs: 4, md: 10 } }}>
            {strengths.map((s, i) => <StrengthItem key={i} icon={s.icon} title={s.title} desc={s.desc} />)}
          </Box>
        </Box>
      </Box>

      {/* ── 3. 툴 & 기술 ── */}
      <Box component="section" aria-labelledby="skills-heading"
        sx={{ bgcolor: '#FFFFFF', py: { xs: 8, sm: 12, md: 15 }, px: { xs: 2.5, sm: 5, md: 8 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Typography variant="caption" sx={{ color: '#FF7A00', ...EYEBROW_SX, display: 'block', mb: 1 }}>
            Skills
          </Typography>
          <Typography id="skills-heading" variant="h2"
            sx={{ fontSize: { xs: '1.5rem', md: '2.25rem' }, color: '#111827', fontWeight: 700, letterSpacing: '-0.03em', mb: { xs: 4, md: 7 } }}>
            툴 &amp; 기술
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 6 } }}>
            {groupedSkills.map(({ label, color, items }) => (
              <Box key={label} component="section" aria-label={label}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 2.5 }}>
                  <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: color }} aria-hidden="true" />
                  <Typography sx={{ fontSize: '0.88rem', fontWeight: 700, color: '#374151' }}>
                    {label}
                  </Typography>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: { xs: 1.5, md: 2 } }}>
                  {items.map(skill => <SkillCard key={skill.id} skill={skill} />)}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ── 4. 이야기 탭 섹션 ── */}
      <Box component="section" aria-labelledby="story-heading"
        sx={{ bgcolor: '#FAFAFA', py: { xs: 8, sm: 12, md: 15 }, px: { xs: 2.5, sm: 5, md: 8 } }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Typography variant="caption" sx={{ color: '#FF7A00', ...EYEBROW_SX, display: 'block', mb: 1 }}>
            My Story
          </Typography>
          <Typography id="story-heading" variant="h2"
            sx={{ fontSize: { xs: '1.5rem', md: '2.25rem' }, color: '#111827', fontWeight: 700, letterSpacing: '-0.03em', mb: { xs: 4, md: 7 } }}>
            이야기
          </Typography>

          <Box sx={{ borderBottom: '1px solid #E5E7EB' }}>
            <Tabs
              value={tab}
              onChange={handleTabChange}
              textColor="inherit"
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              aria-label="나의 이야기 섹션 탭"
              sx={{
                minHeight: 'auto',
                '& .MuiTabs-indicator': { backgroundColor: '#FF7A00', height: '2px', borderRadius: '2px 2px 0 0' },
                '& .MuiTab-root': {
                  minHeight: 'auto', py: 2, px: { xs: 1.5, md: 2.5 },
                  fontSize: { xs: '0.88rem', md: '0.95rem' }, fontWeight: 500,
                  color: '#9CA3AF', letterSpacing: '-0.01em', textTransform: 'none', minWidth: 'auto',
                  transition: 'color 0.2s ease',
                  '&.Mui-selected': { fontWeight: 700, color: '#111827' },
                },
              }}
            >
              {storySections.map((s, i) => (
                <Tab
                  key={s.id}
                  label={s.title}
                  id={`story-tab-${i}`}
                  aria-controls={`story-tabpanel-${i}`}
                  disableRipple
                />
              ))}
            </Tabs>
          </Box>

          {storySections.map((s, i) => (
            <TabPanel key={s.id} value={tab} index={i}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 720 }}>
                {s.content.map((para, pi) => (
                  <Typography key={pi} sx={{ color: '#374151', lineHeight: 1.9, fontSize: { xs: '0.95rem', md: '1.0625rem' }, letterSpacing: '-0.005em', wordBreak: 'keep-all' }}>
                    <Highlight text={para} />
                  </Typography>
                ))}
              </Box>
            </TabPanel>
          ))}
        </Box>
      </Box>

      {/* ── 5. 하단 인용구 ── */}
      <Box sx={{ bgcolor: '#111827', py: { xs: 8, sm: 12, md: 15 }, px: { xs: 2.5, sm: 5, md: 8 }, textAlign: 'center' }}>
        <Box sx={{ maxWidth: 680, mx: 'auto' }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.15)', fontSize: '3rem', lineHeight: 1, mb: 2, fontFamily: 'Georgia, serif' }} aria-hidden="true">
            "
          </Typography>
          <Typography component="blockquote"
            sx={{ color: 'rgba(255,255,255,0.9)', fontSize: { xs: '1.05rem', md: '1.4rem' }, fontWeight: 500, lineHeight: 1.85, letterSpacing: '-0.01em', wordBreak: 'keep-all', mb: 3.5, m: 0 }}>
            보기 좋은 디자인이 아닌,<br />
            사용자 문제를 해결하는 설계 중심의 디자이너
          </Typography>
          <Typography component="cite"
            sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', mt: 3.5, display: 'block' }}>
            — {BASIC_INFO.name}
          </Typography>
        </Box>
      </Box>

    </Box>
  )
}

export default AboutPage
