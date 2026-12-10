import { useParams, Link, Navigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

import { PROJECTS, CATEGORY_STYLES, getProjectBySlug } from '../data/projects'

/* 상단 메뉴(NavBar) 높이 — 첫 화면을 꽉 채울 때 빼 줌 */
const NAV_HEIGHT = { xs: 72, md: 96 }

/* ── 섹션 제목 (Detail view / Process) ── */
const SectionLabel = ({ children, sub }) => (
  <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 7 } }}>
    <Typography sx={{ fontSize: { xs: '1.6rem', md: '2.6rem' }, fontWeight: 700, color: '#111827', letterSpacing: '-0.01em' }}>
      {children}
    </Typography>
    {sub && (
      <Typography sx={{ mt: 1, fontSize: { xs: '0.85rem', md: '0.95rem' }, color: 'text.secondary' }}>
        {sub}
      </Typography>
    )}
  </Box>
)

/* ── 작업 이미지 1장 — 컨테이너 너비에 맞춰 크게 ── */
const WorkImage = ({ src, size, alt }) => (
  <Box
    component="img"
    src={src}
    alt={alt}
    width={size?.[0]}
    height={size?.[1]}
    loading="lazy"
    sx={{
      width: '100%',
      maxWidth: size ? `${size[0]}px` : '100%',
      mx: 'auto',
      height: 'auto',
      aspectRatio: size ? `${size[0]} / ${size[1]}` : undefined,
      display: 'block',
      boxShadow: { xs: '0 4px 16px rgba(0,0,0,0.08)', md: '0 20px 50px rgba(0,0,0,0.12)' },
      '&:not(:last-of-type)': { mb: { xs: 3, md: 6 } },
    }}
  />
)

/* ── 첫 화면 — 작업 파일 맨 위 부분(hero)을 그대로 ──
   큰 이미지(1600px 이상): 화면 너비 가득, 높이는 화면 높이와 이미지 비율 중 작은 쪽
   작은 이미지: 늘리면 흐려지므로 원본 크기로 가운데, 양옆은 heroBg 색 */
const HeroVisual = ({ project }) => {
  const [w, h] = project.heroSize
  const isLarge = w >= 1600
  const pcHeight = isLarge
    ? `min(calc(100vh - ${NAV_HEIGHT.md}px), calc(100vw * ${h} / ${w}))`
    : `min(calc(100vh - ${NAV_HEIGHT.md}px), ${h}px)`

  return (
    <Box
      role="img"
      aria-label={project.title}
      sx={{
        position: 'relative',
        bgcolor: project.heroBg || 'background.default',
        backgroundImage: `url(${project.hero})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        /* 휴대폰은 원본 비율 그대로(글씨 안 잘리게), PC 는 위 규칙대로 */
        backgroundSize: { xs: 'cover', md: isLarge ? 'cover' : 'contain' },
        aspectRatio: { xs: `${w} / ${h}`, md: 'auto' },
        height: { xs: 'auto', md: pcHeight },
      }}
    />
  )
}

/* ── 이전 / 다음 작업물 이동 ── */
const PrevNextNav = ({ prev, next }) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: { xs: 1.5, md: 2 } }}>
    {[{ p: prev, label: '이전 작업물', align: 'left' }, { p: next, label: '다음 작업물', align: 'right' }].map(({ p, label, align }) => (
      <Box
        key={label}
        component={Link}
        to={`/projects/${p.slug}`}
        sx={{
          display: 'block', textAlign: align, textDecoration: 'none',
          p: { xs: 2, md: 3 }, borderRadius: 3, border: '1px solid #E5E7EB',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
          '&:hover': { borderColor: 'primary.main', boxShadow: '0 8px 24px rgba(0,0,0,0.06)' },
        }}
      >
        <Typography sx={{ fontSize: '0.72rem', color: '#9CA3AF', mb: 0.5 }}>
          {align === 'left' ? '← ' : ''}{label}{align === 'right' ? ' →' : ''}
        </Typography>
        <Typography sx={{ fontWeight: 700, color: '#111827', fontSize: { xs: '0.9rem', md: '1rem' }, wordBreak: 'keep-all' }}>
          {p.title}
        </Typography>
      </Box>
    ))}
  </Box>
)

/* ── 상세 페이지 ── */
const ProjectDetailPage = () => {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  if (!project) return <Navigate to="/projects" replace />

  const index = PROJECTS.indexOf(project)
  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const style = CATEGORY_STYLES[project.category]
  const hasImages = project.workImages || project.detailImage

  return (
    <Box>
      {/* 첫 화면 — 대표 이미지 가득 */}
      <HeroVisual project={project} />

      {/* 프로젝트 정보 */}
      <Box sx={{ maxWidth: 1100, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 }, pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 10 } }}>
        <Button
          component={Link}
          to="/projects"
          startIcon={<ArrowBackIcon fontSize="small" />}
          sx={{ color: '#6B7280', fontWeight: 600, px: 0, mb: { xs: 3, md: 4 }, '&:hover': { bgcolor: 'transparent', color: '#111827' } }}
        >
          작업물 목록
        </Button>

        <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', color: style?.color, mb: 1.2 }}>
          {project.category}
        </Typography>
        <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, fontWeight: 700, color: '#111827', wordBreak: 'keep-all', mb: 2.5 }}>
          {project.title}
        </Typography>
        <Box sx={{ width: 48, height: 3, background: 'linear-gradient(90deg, #FF7A00, #F04438)', borderRadius: 1, mb: project.siteUrl ? 3.5 : 0 }} />

        {project.siteUrl && (
          <Button
            variant="outlined"
            href={project.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            endIcon={<OpenInNewIcon fontSize="small" />}
            sx={{ borderRadius: 2, fontWeight: 600, textTransform: 'none' }}
          >
            {project.siteLabel || '기존 사이트 보기'}
          </Button>
        )}
      </Box>

      {/* 작업 이미지 — 페이지 기본 배경 위에 화면 너비 가득 (이미지 없는 작업물은 생략) */}
      {hasImages && (
      <Box sx={{ bgcolor: 'background.default', borderTop: '1px solid #E5E7EB', pt: { xs: 6, md: 12 }, pb: { xs: 6, md: 12 } }}>
        <Box sx={{ width: { xs: '100%', sm: 'min(100% - 64px, 1690px)', md: 'min(100% - 120px, 1690px)' }, mx: 'auto' }}>
          {project.workImages && (
            <Box component="section" sx={{ mb: project.detailImage ? { xs: 8, md: 14 } : 0 }}>
              <SectionLabel sub="결과물">Detail view</SectionLabel>
              {project.workImages.map(({ src, size }, idx) => (
                <WorkImage key={idx} src={src} size={size} alt={`${project.title} 결과물 ${idx + 1}`} />
              ))}
            </Box>
          )}

          {project.detailImage && (
            <Box component="section">
              <SectionLabel sub="작업과정">Process</SectionLabel>
              <WorkImage src={project.detailImage} size={project.detailImageSize} alt={`${project.title} 작업과정`} />
            </Box>
          )}
        </Box>
      </Box>
      )}

      {/* 하단 이동 */}
      <Box sx={{ maxWidth: 1100, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 }, pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 12 } }}>
        <PrevNextNav prev={prev} next={next} />
        <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 5 } }}>
          <Button component={Link} to="/projects" variant="contained" sx={{ px: 4, py: 1.2, borderRadius: 2, fontWeight: 700 }}>
            목록으로
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

export default ProjectDetailPage
