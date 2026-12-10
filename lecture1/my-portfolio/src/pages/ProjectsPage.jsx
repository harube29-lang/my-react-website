import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

import { PROJECTS, CATEGORY_STYLES, CATEGORY_ORDER } from '../data/projects'

/* ── 프로젝트 카드 — 카드 전체를 누르면 상세 페이지(/projects/:slug)로 이동 ── */
const ProjectCard = ({ project }) => (
  <Box
    component={Link}
    to={`/projects/${project.slug}`}
    sx={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      borderRadius: 3,
      overflow: 'hidden',
      border: '1px solid #E5E7EB',
      bgcolor: '#fff',
      textDecoration: 'none',
      color: 'inherit',
      transition: 'transform 0.22s ease, box-shadow 0.22s ease',
      '&:hover': {
        transform: 'translateY(-6px)',
        boxShadow: '0 16px 40px rgba(0,0,0,0.10)',
      },
      '&:hover .thumb-img': { transform: 'scale(1.03)' },
      '&:hover .view-more': { color: 'primary.main', gap: 1 },
    }}
  >
    {/* 썸네일 */}
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        paddingTop: { xs: '58%', sm: '66%' },
        overflow: 'hidden',
        bgcolor: '#F3F4F6',
        flexShrink: 0,
      }}
    >
      <Box
        component="img"
        className="thumb-img"
        src={project.thumbnail}
        alt={project.title}
        loading="lazy"
        sx={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          objectPosition: 'top',
          transition: 'transform 0.4s ease',
        }}
      />
    </Box>

    {/* 텍스트 */}
    <Box sx={{ p: { xs: 2.2, sm: 2.5, md: 3 }, display: 'flex', flexDirection: 'column', flex: 1 }}>
      <Box sx={{ mb: { xs: 1.4, sm: 1.2 } }}>
        <Box
          sx={{
            display: 'inline-block',
            px: 1.2, py: 0.3, borderRadius: 1,
            bgcolor: 'rgba(255,122,0,0.08)',
            color: 'primary.main',
            fontSize: '0.68rem', fontWeight: 700,
            whiteSpace: 'nowrap',
            mb: 0.8,
          }}
        >
          {project.badge}
        </Box>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 700,
            fontSize: '1rem',
            color: '#111827',
            lineHeight: 1.35,
            wordBreak: 'keep-all',
          }}
        >
          {project.title}
        </Typography>
      </Box>

      <Box
        className="view-more"
        sx={{
          mt: 'auto',
          pt: { xs: 0.5, sm: 1 },
          display: 'inline-flex', alignItems: 'center', gap: 0.5,
          fontSize: '0.82rem', fontWeight: 700, color: '#6B7280',
          transition: 'color 0.2s ease, gap 0.2s ease',
        }}
      >
        자세히 보기 <ArrowForwardIcon sx={{ fontSize: '1rem' }} />
      </Box>
    </Box>
  </Box>
)

/* ── 작업물 목록 페이지 ── */
const ProjectsPage = () => {
  const groupedProjects = CATEGORY_ORDER.reduce((acc, category) => {
    const items = PROJECTS.filter(p => p.category === category)
    if (items.length) acc.push({ category, items })
    return acc
  }, [])

  return (
    <Box sx={{ maxWidth: 1100, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 }, py: { xs: 6, sm: 8, md: 12 } }}>

      {/* 헤더 */}
      <Typography
        variant="caption"
        sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', display: 'block', mb: 1, fontSize: '0.72rem' }}
      >
        Portfolio
      </Typography>
      <Typography variant="h1" sx={{ fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' }, mb: 1, wordBreak: 'keep-all', color: '#111827' }}>
        작업물
      </Typography>
      <Box sx={{ width: 48, height: 3, background: 'linear-gradient(90deg, #FF7A00, #F04438)', borderRadius: 1, mb: 2 }} />
      <Typography variant="body1" color="text.secondary" sx={{ mb: { xs: 6, md: 8 }, wordBreak: 'keep-all' }}>
        직접 기획하고 디자인한 작업물들을 소개합니다.
      </Typography>

      {/* 카테고리별 섹션 */}
      {groupedProjects.map(({ category, items }, i) => {
        const style = CATEGORY_STYLES[category]
        return (
          <Box
            key={category}
            component="section"
            aria-label={`${category} 카테고리`}
            sx={{
              pt: i > 0 ? { xs: 6, md: 8 } : 0,
              mt: i > 0 ? { xs: 6, md: 8 } : 0,
              borderTop: i > 0 ? '1px solid #E5E7EB' : 'none',
              mb: { xs: 7, md: 9 },
            }}
          >
            {/* 섹션 헤더 */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: { xs: 3, md: 4 } }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: style.color }} aria-hidden="true" />
              <Typography sx={{ fontSize: { xs: '0.85rem', md: '0.9rem' }, fontWeight: 700, color: style.color, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                {category}
              </Typography>
              <Box sx={{ flex: 1, height: '1px', bgcolor: '#F3F4F6' }} />
            </Box>

            {/* 모바일 1열 / sm 이상 2열 그리드 */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                gap: { xs: 2.5, sm: 3, md: 4 },
              }}
            >
              {items.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

export default ProjectsPage
