import { Link, useSearchParams } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import { PROJECTS, CATEGORY_STYLES, CATEGORY_ORDER, CATEGORY_LABELS } from '../data/projects'
import { EYEBROW_SX } from '../theme'

/* ── 프로젝트 카드 — 카드 전체를 누르면 상세 페이지(/projects/:slug)로 이동 ── */
const ProjectCard = ({ project }) => (
  <Box
    component={Link}
    to={`/projects/${project.slug}`}
    sx={{
      display: 'flex',
      /* 아주 긴 띠 배너(가로:세로 3 이상)는 한 줄을 통째로 */
      gridColumn: project.thumbSize && project.thumbSize[0] / project.thumbSize[1] >= 3 ? '1 / -1' : 'auto',
      flexDirection: 'column',
      height: project.thumbSize ? 'auto' : '100%',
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
    }}
  >
    {/* 썸네일 */}
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        /* 기본은 세로로 긴 4:5, 배너처럼 thumbSize 가 있으면 그 비율 그대로 */
        paddingTop: project.thumbSize ? `${(project.thumbSize[1] / project.thumbSize[0]) * 100}%` : '125%',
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
          objectPosition: 'center',
          transition: 'transform 0.4s ease',
        }}
      />
    </Box>

    {/* 텍스트 */}
    <Box sx={{ px: { xs: 1.5, md: 2 }, py: { xs: 1.2, md: 1.8 } }}>
      {project.badge && (
        <Box
          sx={{
            display: 'inline-block',
            px: 1.2, py: 0.3, borderRadius: 1,
            bgcolor: 'rgba(255,122,0,0.08)',
            color: 'primary.main',
            fontSize: '0.72rem', fontWeight: 700,
            whiteSpace: 'nowrap',
            mb: 0.8,
          }}
        >
          {project.badge}
        </Box>
      )}
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 700, fontSize: { xs: '0.88rem', md: '1.05rem' }, color: '#111827', lineHeight: 1.35, wordBreak: 'keep-all' }}
      >
        {project.title}
      </Typography>
    </Box>
  </Box>
)

/* ── 작업물 목록 페이지 ── */
/* 작업물이 하나라도 있는 카테고리만 (숨긴 작업물만 있는 카테고리는 버튼도 숨김) */
const ACTIVE_CATEGORIES = CATEGORY_ORDER.filter(c => PROJECTS.some(p => p.category === c))

/* ── 카테고리 버튼 줄 — 전체 + 카테고리 순서대로 ── */
const CategoryFilter = ({ selected, onSelect }) => (
  <Box
    role="tablist"
    aria-label="카테고리"
    sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: { xs: 4, md: 7 } }}
  >
    {[{ key: 'ALL', label: '전체' }, ...ACTIVE_CATEGORIES.map(key => ({ key, label: CATEGORY_LABELS[key] }))].map(({ key, label }) => {
      const active = selected === key
      return (
        <Box
          key={key}
          component="button"
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onSelect(key)}
          sx={{
            px: { xs: 1.6, md: 2.2 }, py: { xs: 0.7, md: 1 },
            borderRadius: 999,
            border: '1px solid',
            borderColor: active ? 'primary.main' : '#E5E7EB',
            bgcolor: active ? 'primary.main' : '#fff',
            color: active ? '#fff' : '#4B5563',
            fontSize: { xs: '0.85rem', md: '0.95rem' }, fontWeight: 600, fontFamily: 'inherit',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': { borderColor: 'primary.main', color: active ? '#fff' : 'primary.main' },
          }}
        >
          {label}
        </Box>
      )
    })}
  </Box>
)

const ProjectsPage = () => {
  /* 선택한 카테고리를 주소(?category=)에 남겨서 뒤로 가기 해도 유지 */
  const [searchParams, setSearchParams] = useSearchParams()
  const param = searchParams.get('category')
  const selected = ACTIVE_CATEGORIES.includes(param) ? param : 'ALL'
  const handleSelect = key => setSearchParams(key === 'ALL' ? {} : { category: key }, { replace: true })

  const groupedProjects = CATEGORY_ORDER.filter(c => selected === 'ALL' || c === selected).reduce((acc, category) => {
    const items = PROJECTS.filter(p => p.category === category)
    if (items.length) acc.push({ category, items })
    return acc
  }, [])

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, sm: 5, md: 8 }, py: { xs: 8, sm: 12, md: 15 }, boxSizing: 'content-box' }}>

      {/* 헤더 */}
      <Typography
        variant="caption"
        sx={{ color: 'primary.main', ...EYEBROW_SX, display: 'block', mb: 1 }}
      >
        Portfolio
      </Typography>
      <Typography variant="h1" sx={{ fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' }, mb: 2, wordBreak: 'keep-all', color: '#111827' }}>
        작업물
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: { xs: 4, md: 7 }, wordBreak: 'keep-all' }}>
        직접 기획하고 디자인한 작업물들을 소개합니다.
      </Typography>

      <CategoryFilter selected={selected} onSelect={handleSelect} />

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
              <Typography sx={{ fontSize: { xs: '0.9rem', md: '1rem' }, fontWeight: 700, color: style.color, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                {category}
              </Typography>
              <Box sx={{ flex: 1, height: '1px', bgcolor: '#F3F4F6' }} />
            </Box>

            {/* 가로 정렬 — PC 한 줄에 5개, 화면이 좁아도 최소 2개씩 (배너는 가로로 길어서 2개씩) */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: (category === 'BANNER' || category === 'SAFETY CAMPAIGN')
                  ? { xs: '1fr', sm: 'repeat(2, 1fr)' }
                  : { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' },
                gap: { xs: 1.5, md: 3 },
                alignItems: 'start',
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
