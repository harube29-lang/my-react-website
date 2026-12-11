import { useParams, Link, Navigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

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

  /* 작업 파일 맨 위(hero) → 작업 이미지 → 나머지 순서로 끊김 없이 */
  const images = [
    project.hero && { src: project.hero, size: project.heroSize },
    ...(project.workImages || []),
    project.detailImage && { src: project.detailImage, size: project.detailImageSize },
  ].filter(Boolean)

  return (
    <Box>
      {/* 제목 */}
      <Box sx={{ maxWidth: COLUMN, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 }, pt: { xs: 4, md: 6 }, pb: { xs: 3, md: 4 }, boxSizing: 'content-box' }}>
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

      {/* 하단 이동 */}
      <Box sx={{ maxWidth: 1100, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 }, pt: { xs: 6, md: 10 }, pb: { xs: 8, md: 12 } }}>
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
