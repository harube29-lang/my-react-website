import { useParams, Link, Navigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

import FloatingProjectNav from '../components/FloatingProjectNav'
import { PROJECTS, getProjectBySlug } from '../data/projects'

/* 작업 이미지가 놓이는 가운데 열의 최대 너비 */
const COLUMN = 1400

/* ── 작업 이미지 1장 — 가운데 한 줄로, 간격·그림자 없이 이어 붙임 ──
   원본보다 크게 늘리지 않음(작은 이미지는 원본 크기로 가운데) */
const StackImage = ({ src, size, alt, eager }) => (
  <Box
    component="img"
    src={src}
    alt={alt}
    width={size?.[0]}
    height={size?.[1]}
    loading={eager ? 'eager' : 'lazy'}
    sx={{
      display: 'block',
      width: '100%',
      maxWidth: size ? `${size[0]}px` : '100%',
      height: 'auto',
      aspectRatio: size ? `${size[0]} / ${size[1]}` : undefined,
      mx: 'auto',
    }}
  />
)

/* ── 모바일 전용: 페이지 끝 이전 / 다음 작업물 카드 (PC는 좌우 떠 있는 화살표) ── */
const NavCard = ({ project, isPrev }) => (
  <Box
    component={Link}
    to={`/projects/${project.slug}`}
    sx={{
      display: 'block', minWidth: 0, textDecoration: 'none', color: 'inherit',
      bgcolor: '#fff', border: '1px solid #E5E7EB', borderRadius: 3, overflow: 'hidden',
      '&:active': { borderColor: 'primary.main' },
    }}
  >
    <Box component="img" src={project.thumbnail} alt="" loading="lazy"
      sx={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', bgcolor: '#F3F4F6' }} />
    <Box sx={{ p: 1.75, textAlign: isPrev ? 'left' : 'right' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: isPrev ? 'flex-start' : 'flex-end', color: '#9CA3AF', fontSize: '0.75rem', fontWeight: 600, mb: 0.5 }}>
        {isPrev && <ChevronLeftIcon sx={{ fontSize: 18, ml: -0.5 }} />}
        {isPrev ? '이전 작업물' : '다음 작업물'}
        {!isPrev && <ChevronRightIcon sx={{ fontSize: 18, mr: -0.5 }} />}
      </Box>
      <Typography sx={{ fontSize: '0.95rem', fontWeight: 700, color: '#111827', lineHeight: 1.35 }}>
        {project.title}
      </Typography>
    </Box>
  </Box>
)

const MobileProjectNav = ({ prev, next }) => (
  <Box sx={{ display: { xs: 'grid', md: 'none' }, gridTemplateColumns: '1fr 1fr', gap: 1.5, px: 2.5, pt: 5, pb: 10 }}>
    <NavCard project={prev} isPrev />
    <NavCard project={next} />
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

  /* 작업 파일 맨 위(hero) → 작업 이미지 → 나머지 순서로 끊김 없이 */
  const images = [
    project.hero && { src: project.hero, size: project.heroSize },
    ...(project.workImages || []),
    project.detailImage && { src: project.detailImage, size: project.detailImageSize },
  ].filter(Boolean)

  /* 화면에 실제로 보이는 이미지 폭(가장 넓은 이미지, 최대 COLUMN) — 떠 있는 화살표 위치 기준 */
  const contentWidth = Math.min(COLUMN, Math.max(...images.map(({ size }) => size?.[0] || COLUMN)))

  return (
    <Box>
      {/* 스크롤 중에도 항상 보이는 이전 / 다음 버튼 */}
      <FloatingProjectNav prev={prev} next={next} contentWidth={contentWidth} />

      {/* 제목 */}
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, sm: 5, md: 8 }, pt: { xs: 4, md: 6 }, pb: { xs: 4, md: 5 }, boxSizing: 'content-box' }}>
        <Button
          component={Link}
          to="/projects"
          startIcon={<ArrowBackIcon fontSize="small" />}
          sx={{ color: '#6B7280', fontWeight: 600, px: 0, mb: { xs: 2, md: 3 }, '&:hover': { bgcolor: 'transparent', color: '#111827' } }}
        >
          작업물 목록
        </Button>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Typography variant="h1" sx={{ fontSize: { xs: '1.35rem', md: '1.75rem' }, fontWeight: 700, color: '#111827', wordBreak: 'keep-all' }}>
            {project.title}
          </Typography>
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
      </Box>

      {/* 작업 이미지 — 가운데 한 줄, 위에서부터 이어서 */}
      <Box sx={{ maxWidth: COLUMN, mx: 'auto', px: { xs: 0, md: 6 }, boxSizing: 'content-box' }}>
        {images.map(({ src, size }, idx) => (
          <StackImage key={idx} src={src} size={size} eager={idx === 0} alt={`${project.title} ${idx + 1}`} />
        ))}
      </Box>

      {/* 모바일: 이전 / 다음 작업물 카드 */}
      <MobileProjectNav prev={prev} next={next} />

      {/* PC: 마지막 이미지 아래 여백 */}
      <Box sx={{ display: { xs: 'none', md: 'block' }, height: 120 }} />
    </Box>
  )
}

export default ProjectDetailPage
