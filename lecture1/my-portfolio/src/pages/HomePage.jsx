import { keyframes } from '@emotion/react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import { Link } from 'react-router-dom'
import { alpha } from '@mui/material/styles'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import profileImg from '../assets/profile.png'
import thumbArchive  from '../assets/hero_archive.webp'
import thumbParis    from '../assets/hero_paris.webp'
import thumbNatuur   from '../assets/hero_natuur.webp'
import thumbHospital from '../assets/hero_uuh.webp'
import thumbTmt      from '../assets/card_tmt_1.webp'
import thumbHani     from '../assets/hero_hani.webp'
import thumbSafety   from '../assets/banner_safety_hook.webp'
import ContactSection from '../components/Contact/ContactSection'
import { EYEBROW_SX } from '../theme'
import { usePortfolio, CATEGORY_COLORS } from '../context/PortfolioContext'

const CATEGORY_COLORS_PROJECT = {
  'WEB DESIGN':     '#9CA3AF',
  'AI VIBE CODING': '#C4B5FD',
  'CARD NEWS':      '#FDA4AF',
  'DETAIL PAGE':    '#86EFAC',
  'SAFETY CAMPAIGN': '#93C5FD',
}

const HOME_PROJECTS = [
  { id: 1, slug: 'archive-coffee', title: '아카이브 커피',       category: 'WEB DESIGN',     badge: '자체제작', thumbnail: thumbArchive  },
  { id: 2, slug: 'paris-croissant', title: '파리크라상',          category: 'WEB DESIGN',     badge: '리디자인', thumbnail: thumbParis    },
  { id: 3, slug: 'natuur', title: '나뚜루',              category: 'WEB DESIGN',     badge: '리디자인', thumbnail: thumbNatuur   },
  { id: 4, slug: 'uuh', title: '울산대학교병원',      category: 'WEB DESIGN',     badge: '리디자인', thumbnail: thumbHospital },
  /* 가로로 긴 배너 — 두 칸을 합쳐 한 줄 전체, 배너 비율 그대로 (wide) */
  { id: 7, slug: 'safety-hook-banner', title: '안전교육 - 안전고리 배너', category: 'SAFETY CAMPAIGN', thumbnail: thumbSafety, wide: true },
  { id: 6, slug: 'hani-orchard', title: '하니네 과수원', category: 'DETAIL PAGE', thumbnail: thumbHani },
  { id: 5, slug: 'tmt-pizza', title: '티엠티피자 시그니처 배너', category: 'CARD NEWS', thumbnail: thumbTmt },
]

/* ════════════════════════════════════════
   애니메이션 키프레임
════════════════════════════════════════ */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0);    }
`
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`
const bounceY = keyframes`
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(8px); }
`
const fadeInFaint = keyframes`
  from { opacity: 0;    }
  to   { opacity: 0.06; }
`


/* ════════════════════════════════════════
   공통 섹션 래퍼 / 레이블
════════════════════════════════════════ */
const Section = ({ id, bg, children }) => (
  <Box id={id} component="section"
    sx={{ backgroundColor: bg || 'background.default',
          py: { xs: 8, sm: 12, md: 15 }, px: { xs: 2.5, sm: 5, md: 8 } }}>
    <Box sx={{ maxWidth: 1200, mx: 'auto' }}>{children}</Box>
  </Box>
)

const Label = ({ children }) => (
  <Typography variant="caption"
    sx={{ display: 'inline-block', color: 'primary.main', ...EYEBROW_SX, mb: 1 }}>
    {children}
  </Typography>
)

/* ════════════════════════════════════════
   HomePage
════════════════════════════════════════ */
const HomePage = () => {
  const { homeData } = usePortfolio()
  const { homeContent, topSkills, basicInfo } = homeData

  const storySummary = homeContent.find(s => s.id === 'dev-story')?.summary ?? ''

  return (
    <Box>

      {/* ══════════════════════════════════════
          1. HERO  —  타이포그래피 중심 미니멀
      ══════════════════════════════════════ */}
      <Box
        id="hero"
        component="section"
        sx={{
          position: 'relative',
          bgcolor: '#FFFFFF',
          backgroundImage: "repeating-linear-gradient(rgba(255,122,0,0.14) 0 1px, transparent 1px 100%), repeating-linear-gradient(90deg, rgba(255,122,0,0.14) 0 1px, transparent 1px 100%)",
          backgroundSize: '36px 36px',
          minHeight: { xs: '100svh', sm: '100vh', md: '100vh' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
          pt: { xs: 7, sm: 12, md: 16 },
          pb: { xs: 6,  sm: 10, md: 14 },
        }}
      >

        {/* ── 배경 워터마크 "HYEKYOUNG" ── */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              fontFamily: '"Archivo Black", sans-serif',
              fontSize: { xs: '15vw', sm: '15vw', md: '14.5vw' },
              fontWeight: 900,
              color: '#111827',
              whiteSpace: 'nowrap',
              letterSpacing: '-0.02em',
              lineHeight: 1,
              flexShrink: 0,
              animation: `${fadeInFaint} 1.2s ease both`,
            }}
          >
            HYE KYOUNG
          </Box>
        </Box>

        {/* ── 메인 콘텐츠 레이어 ── */}
        <Box
          sx={{
            position: 'relative', zIndex: 1,
            maxWidth: 1200,
            mx: 'auto',
            px: { xs: 2.5, sm: 5, md: 8 },
            boxSizing: 'content-box',
            /* 여백(px)을 뺀 너비 — 100%로 두면 모바일에서 화면보다 넓어져 내용이 오른쪽으로 밀림 */
            width: { xs: 'calc(100% - 40px)', sm: 'calc(100% - 80px)', md: 'calc(100% - 128px)' },
          }}
        >
          {/* 좌측 상단 소캡션 */}
          <Typography
            sx={{
              fontFamily: '"Pretendard", sans-serif',
              fontSize: { xs: '0.82rem', sm: '0.9rem', md: '1.05rem' },
              fontWeight: 700,
              color: '#111827',
              letterSpacing: '-0.01em',
              mb: { xs: 2.5, md: 3 },
              animation: `${fadeUp} 0.6s 0.1s ease both`,
              opacity: 0,
            }}
          >
            누구나 찾게 만드는, 즐거움을 만드는
          </Typography>

          {/* ── 거대 로고타입 "hye kyoung" ── */}
          <Box
            sx={{
              mb: { xs: 4, sm: 5, md: 6, lg: 7 },
              animation: `${fadeUp} 0.7s 0.2s ease both`,
              opacity: 0,
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'center',
              flexWrap: 'nowrap',
              gap: 0,
              width: '100%',
              overflow: 'visible',
              pb: '0.12em',
            }}
          >
            <Box
              component="span"
              sx={{
                fontFamily: '"Archivo Black", sans-serif',
                fontSize: { xs: '11vw', sm: '9vw', md: '8vw', lg: '7vw' },
                fontWeight: 900,
                background: 'linear-gradient(135deg, #FF7A00 0%, #F04438 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: { xs: '-0.02em', sm: '-0.03em', md: '-0.04em' },
                lineHeight: 1.15,
                display: 'inline-block',
              }}
            >
              hye&nbsp;
            </Box>

            <Box
              component="span"
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: { xs: '11vw', sm: '9vw', md: '8vw', lg: '7vw' },
                fontStyle: 'italic',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #FF7A00 0%, #F04438 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: { xs: '-0.02em', md: '-0.025em' },
                lineHeight: 1.15,
                display: 'inline-block',
              }}
            >
              kyoung
            </Box>
          </Box>

          {/* 얇은 구분선 */}
          <Box
            sx={{
              width: 48, height: 2,
              background: 'linear-gradient(90deg, #FF7A00, #F04438)',
              borderRadius: 1,
              mx: 'auto',
              mb: { xs: 4, sm: 5, md: 6, lg: 7 },
              animation: `${fadeIn} 0.5s 0.5s ease both`,
              opacity: 0,
            }}
          />

          {/* 소개 문구 — 메인 한 줄(핵심 단어 강조) + 서브 설명 */}
          <Box
            sx={{
              textAlign: 'center',
              animation: `${fadeUp} 0.7s 0.42s ease both`,
              opacity: 0,
            }}
          >
            <Typography
              component="p"
              sx={{
                fontFamily: '"Pretendard", sans-serif',
                fontSize: { xs: '1.3rem', sm: '1.6rem', md: '2.1rem' },
                fontWeight: 700,
                color: '#111827',
                letterSpacing: '-0.03em',
                lineHeight: 1.4,
                wordBreak: 'keep-all',
                mb: { xs: 1, md: 1.5 },
              }}
            >
              감각적으로 시선을 끌고,<br />
              <Box component="span" sx={{ color: 'primary.main' }}>선명하게 전달하는</Box>
              {' '}디자인을 만듭니다.
            </Typography>
            <Typography
              sx={{
                fontFamily: '"Pretendard", sans-serif',
                fontSize: { xs: '0.86rem', sm: '0.95rem', md: '1.05rem' },
                color: '#6B7280',
                lineHeight: 1.7,
                letterSpacing: '-0.01em',
                wordBreak: 'keep-all',
              }}
            >
              웹사이트부터 상세페이지·배너·교육자료까지 만드는{' '}
              {/* 모바일은 '디자이너 황혜경입니다.'를 한 줄로 */}
              <Box component="span" sx={{ display: { xs: 'block', sm: 'inline' } }}>디자이너 황혜경입니다.</Box>
            </Typography>

            {/* CTA */}
            <Box sx={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: { xs: 2.5, md: 3 },
              mt: { xs: 4, sm: 4.5, md: 5.5 },
              animation: `${fadeUp} 0.6s 0.6s ease both`,
              opacity: 0,
            }}>

              {/* 주요 + 보조 버튼 */}
              <Box sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                gap: { xs: 1, sm: 2, md: 2.5 },
                width: 'auto',
              }}>
                <Button
                  component={Link} to="/projects"
                  variant="contained" color="primary"
                  sx={{
                    width: 'auto',
                    px: { xs: 2.2, sm: 3.5, md: 4.5 },
                    py: { xs: 1, md: 1.35 },
                    minHeight: 44,
                    fontFamily: '"Pretendard", sans-serif',
                    fontWeight: 700, fontSize: { xs: '0.82rem', md: '0.92rem' },
                    boxShadow: '0 4px 18px rgba(255,122,0,0.3)',
                    transition: 'all 0.28s cubic-bezier(.34,1.56,.64,1)',
                    willChange: 'transform',
                    '&:hover': {
                      transform: 'perspective(600px) translateY(-3px) rotateX(6deg)',
                      boxShadow: '0 14px 38px rgba(255,122,0,0.48)',
                    },
                  }}
                >
                  포트폴리오 보기
                </Button>
                <Button
                  onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                  variant="outlined" color="primary"
                  sx={{
                    width: 'auto',
                    px: { xs: 2.2, sm: 3.5, md: 4.5 },
                    py: { xs: 1, md: 1.35 },
                    minHeight: 44,
                    fontFamily: '"Pretendard", sans-serif',
                    fontWeight: 600, fontSize: { xs: '0.82rem', md: '0.92rem' },
                    borderWidth: '1.5px',
                    transition: 'all 0.28s cubic-bezier(.34,1.56,.64,1)',
                    willChange: 'transform',
                    '&:hover': {
                      transform: 'perspective(600px) translateY(-3px) rotateX(6deg)',
                      borderWidth: '1.5px', bgcolor: 'rgba(255,122,0,0.05)',
                      boxShadow: '0 8px 24px rgba(255,122,0,0.2)',
                    },
                  }}
                >
                  연락하기
                </Button>
              </Box>

              {/* 소셜 아이콘 — 실제 프로필 URL 준비되면 다시 노출 예정 */}
              <Box sx={{ display: 'none', gap: { xs: 1.5, md: 1.2 } }}>
                <IconButton
                  href="https://github.com/harube29-lang"
                  target="_blank" rel="noopener noreferrer"
                  sx={{
                    color: '#6B7280',
                    border: '1px solid #E5E7EB',
                    width: 44, height: 44,
                    transition: 'all 0.22s ease',
                    '&:hover': { color: '#111827', borderColor: '#111827', bgcolor: '#F3F4F6', transform: 'translateY(-3px)' },
                  }}
                >
                  <GitHubIcon sx={{ fontSize: '1.2rem' }} />
                </IconButton>
                <IconButton
                  href="https://www.linkedin.com"
                  target="_blank" rel="noopener noreferrer"
                  sx={{
                    color: '#6B7280',
                    border: '1px solid #E5E7EB',
                    width: 44, height: 44,
                    transition: 'all 0.22s ease',
                    '&:hover': { color: '#0A66C2', borderColor: '#0A66C2', bgcolor: 'rgba(10,102,194,0.06)', transform: 'translateY(-3px)' },
                  }}
                >
                  <LinkedInIcon sx={{ fontSize: '1.2rem' }} />
                </IconButton>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* ── 스크롤 인디케이터 ── */}
        <Box
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          sx={{
            position: 'absolute', bottom: { xs: 22, md: 30 }, left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5,
            cursor: 'pointer', userSelect: 'none',
            animation: `${fadeIn} 0.8s 1s ease both`, opacity: 0,
            transition: 'opacity 0.2s',
            '&:hover': { opacity: 0.6 },
          }}
        >
          <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: '#9CA3AF', letterSpacing: '0.18em' }}>
            SCROLL
          </Typography>
          <KeyboardArrowDownIcon sx={{
            color: '#D1D5DB', fontSize: '1.2rem',
            animation: `${bounceY} 1.5s ease-in-out infinite`,
          }} />
        </Box>
      </Box>
      {/* ── Hero 끝 ── */}


      {/* ══════════════════════════════════════
          2. Portfolio — 담당자가 작업물부터 보도록 Hero 바로 다음
      ══════════════════════════════════════ */}
      <Section id="projects" bg="#FFFFFF">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                   mb: { xs: 4, md: 7 }, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Label>Portfolio</Label>
            <Typography variant="h2"
              sx={{ fontSize: { xs: '1.6rem', sm: '2.3rem', md: '2.75rem' }, wordBreak: 'keep-all' }}>
              포트폴리오
            </Typography>
          </Box>
          <Button variant="outlined" color="primary" component={Link} to="/projects" sx={{ px: 2.5, py: 1 }}>
            전체 보기 →
          </Button>
        </Box>

        {/* 2열 썸네일 그리드 */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: { xs: 1.2, md: 3 },
          }}
        >
          {HOME_PROJECTS.map(p => (
            <Box
              key={p.id}
              component={Link}
              to={`/projects/${p.slug}`}
              sx={{
                display: 'block',
                position: 'relative',
                gridColumn: p.wide ? '1 / -1' : 'auto',
                paddingTop: p.wide ? '20%' : '66%',
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid #E5E7EB',
                textDecoration: 'none',
                cursor: 'pointer',
                '&:hover .thumb-overlay': { opacity: 1 },
                '&:hover img': { transform: 'scale(1.04)' },
              }}
            >
              <Box
                component="img"
                src={p.thumbnail}
                alt={p.title}
                loading="lazy"
                sx={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  objectFit: 'cover', objectPosition: 'top',
                  transition: 'transform 0.4s ease',
                }}
              />
              {/* 오버레이 — 모바일(터치)은 항상 노출, sm 이상은 호버 시에만 */}
              <Box
                className="thumb-overlay"
                sx={{
                  position: 'absolute', inset: 0,
                  background: { xs: 'linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.05) 60%)', sm: 'rgba(0,0,0,0.45)' },
                  display: 'flex', flexDirection: 'column',
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  justifyContent: { xs: 'flex-end', sm: 'center' },
                  p: { xs: 1.2, sm: 0 },
                  /* 가로 배너는 모바일에서 제목이 배너 글씨를 가려서 숨김 */
                  opacity: { xs: p.wide ? 0 : 1, sm: 0 },
                  transition: 'opacity 0.3s ease',
                }}
              >
                <Typography
                  sx={{
                    display: { xs: 'none', sm: 'block' },
                    color: CATEGORY_COLORS_PROJECT[p.category], fontSize: '0.66rem', fontWeight: 700,
                    letterSpacing: '0.14em', textTransform: 'uppercase', mb: 0.8,
                  }}
                >
                  {p.category}
                </Typography>
                {p.badge && <Box
                  sx={{
                    px: 1.4, py: 0.4, borderRadius: 1,
                    bgcolor: 'rgba(255,122,0,0.85)',
                    color: '#fff', fontSize: { xs: '0.6rem', sm: '0.68rem' }, fontWeight: 700, mb: { xs: 0.6, sm: 1 },
                  }}
                >
                  {p.badge}
                </Box>}
                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: '0.85rem', sm: '1.1rem' }, lineHeight: 1.3, wordBreak: 'keep-all' }}>
                  {p.title}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Section>


      {/* ══════════════════════════════════════
          3. About Me
      ══════════════════════════════════════ */}
      <Section id="about" bg="#FFFFFF">

        {/* 헤더 + 프로필 카드 — 제목 옆에 사진, 모바일에선 스토리·철학을 아래 전체 폭으로 */}
        <Box sx={{ display: 'grid',
                   gridTemplateColumns: '1fr auto',
                   gridTemplateAreas: { xs: '"head photo" "body body"', md: '"head photo" "body photo"' },
                   alignItems: 'start', columnGap: { xs: 2, md: 10 }, mb: { xs: 5, md: 9 } }}>
          <Box sx={{ gridArea: 'head', minWidth: 0, alignSelf: { xs: 'center', md: 'end' } }}>
            <Label>About Me</Label>
            <Typography variant="h2"
              sx={{ fontSize: { xs: '1.2rem', sm: '1.7rem', md: '2.1rem' }, lineHeight: 1.45, mb: { xs: 0, md: 4 }, wordBreak: 'keep-all' }}>
              고객과의 커뮤니케이션을 통해 니즈를 제대로 파악하고
              {/* PC는 두 줄로 나눠 보이게, 모바일은 자연스럽게 줄바꿈 */}
              <Box component="br" sx={{ display: { xs: 'none', md: 'block' } }} />
              {' '}또렷하게 선명하게 표현하는 {basicInfo.name}입니다.
            </Typography>
          </Box>

          <Box sx={{ gridArea: 'body', minWidth: 0, mt: { xs: 3.5, md: 0 } }}>

            {/* homeData.homeContent — showInHome 섹션 요약 (context 실시간 연동) */}
            {homeContent.map((sec, i) => (
              <Box key={sec.id} sx={{ mb: i < homeContent.length - 1 ? 2.5 : 3.5 }}>
                {homeContent.length > 1 && (
                  <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: 'primary.main',
                                    letterSpacing: '0.1em', textTransform: 'uppercase', mb: 0.6 }}>
                    {sec.title}
                  </Typography>
                )}
                <Typography variant="body1"
                  sx={{ color: 'text.secondary', fontSize: { xs: '0.95rem', md: '1.0625rem' }, lineHeight: { xs: 1.8, md: 1.9 }, wordBreak: 'keep-all',
                        /* 모바일은 줄바꿈 없이 자연스럽게 이어지게, PC는 지정한 줄바꿈 유지 */
                        whiteSpace: { xs: 'normal', md: 'pre-line' } }}>
                  {sec.summary}
                </Typography>
              </Box>
            ))}

            {/* 주요 스킬 미니 아이콘 (context topSkills 연동) */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: { xs: 4, md: 5 } }}>
              {topSkills.map(skill => {
                const Icon = skill.Icon
                const color = CATEGORY_COLORS[skill.category]
                return (
                  <Box key={skill.id}
                    sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.8,
                          px: 1.5, py: 0.65, borderRadius: 1.5,
                          bgcolor: alpha(color, 0.07), border: `1px solid ${alpha(color, 0.18)}` }}>
                    <Icon size={13} color={color} />
                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 600, color: '#374151', letterSpacing: '-0.01em' }}>
                      {skill.name}
                    </Typography>
                  </Box>
                )
              })}
            </Box>
          </Box>

          {/* 프로필 카드 */}
          <Box sx={{ gridArea: 'photo', flexShrink: 0, display: 'flex', justifyContent: 'flex-end', alignSelf: 'center' }}>
            <Box sx={{ border: '1px solid #F3F4F6', borderRadius: 3, overflow: 'hidden', width: { xs: 112, sm: 160, md: 220 }, boxShadow: '0 4px 20px rgba(0,0,0,0.07)' }}>
              <Box component="img" src={profileImg} alt={`${basicInfo.name} 프로필`}
                sx={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', display: 'block' }} />
              <Box sx={{ p: { xs: 1.2, md: 2 }, bgcolor: '#FAFAFA' }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: '#111827' }}>
                  {basicInfo.name}
                </Typography>
                <Typography sx={{ color: '#6B7280', fontSize: { xs: '0.7rem', md: '0.78rem' }, mt: 0.3, whiteSpace: 'nowrap' }}>
                  {basicInfo.role}
                </Typography>
                <Box sx={{ width: 24, height: '1px', bgcolor: '#E5E7EB', my: 1.2 }} />
                <Typography sx={{ fontSize: '0.8rem', color: '#9CA3AF' }}>
                  {basicInfo.education}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Button variant="contained" color="primary" component={Link} to="/about"
          size="large" sx={{ px: 3.5, py: 1.4 }}>
          더 알아보기
        </Button>
      </Section>


      {/* ══════════════════════════════════════
          4. Contact
      ══════════════════════════════════════ */}
      <ContactSection />

    </Box>
  )
}

export default HomePage
