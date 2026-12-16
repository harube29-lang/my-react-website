import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

/* ── 화면에 고정되는 이전 / 다음 작업물 버튼 ──
   스크롤 위치와 상관없이 항상 보임
   - PC: 화면 좌우 가운데, 마우스를 올리면 작업물 이름이 펼쳐짐
   - 모바일: 화면 아래 가운데에 두 버튼을 나란히 (오른쪽 아래 ↑ 버튼과 겹치지 않게) */
const FloatingButton = ({ project, side, contentWidth }) => {
  const isPrev = side === 'left'
  const Icon = isPrev ? ChevronLeftIcon : ChevronRightIcon

  return (
    <Box
      component={Link}
      to={`/projects/${project.slug}`}
      aria-label={`${isPrev ? '이전' : '다음'} 작업물: ${project.title}`}
      sx={{
        position: 'fixed',
        zIndex: 1100,
        /* PC: 작업 이미지 가장자리에서 28px 바깥 (화면이 좁으면 화면 끝 20px) */
        [side]: { xs: 'calc(50% - 48px)', md: `max(20px, calc(50% - ${contentWidth / 2}px - 80px))` },
        top: { xs: 'auto', md: '50%' },
        bottom: { xs: 16, md: 'auto' },
        transform: { md: 'translateY(-50%)' },
        display: 'flex',
        flexDirection: isPrev ? 'row' : 'row-reverse',
        alignItems: 'center',
        height: { xs: 44, md: 52 },
        minWidth: { xs: 44, md: 52 },
        borderRadius: 999,
        bgcolor: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(6px)',
        border: '1px solid #E5E7EB',
        boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        color: '#111827',
        textDecoration: 'none',
        overflow: 'hidden',
        transition: 'border-color 0.2s ease, color 0.2s ease',
        '& .navLabel': { maxWidth: 0, opacity: 0, transition: 'max-width 0.3s ease, opacity 0.2s ease, padding 0.3s ease' },
        '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
        '@media (hover: hover) and (min-width: 900px)': {
          '&:hover .navLabel': { maxWidth: 240, opacity: 1, [isPrev ? 'pr' : 'pl']: 2.5 },
        },
      }}
    >
      <Box sx={{ width: { xs: 42, md: 50 }, flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
        <Icon />
      </Box>
      <Box className="navLabel" sx={{ whiteSpace: 'nowrap', textAlign: isPrev ? 'left' : 'right' }}>
        <Typography sx={{ fontSize: '0.68rem', color: '#9CA3AF', lineHeight: 1.3 }}>
          {isPrev ? '이전 작업물' : '다음 작업물'}
        </Typography>
        <Typography sx={{ fontSize: '0.88rem', fontWeight: 700, color: '#111827', lineHeight: 1.3 }}>
          {project.title}
        </Typography>
      </Box>
    </Box>
  )
}

const FloatingProjectNav = ({ prev, next, contentWidth }) => (
  <>
    <FloatingButton project={prev} side="left" contentWidth={contentWidth} />
    <FloatingButton project={next} side="right" contentWidth={contentWidth} />
  </>
)

export default FloatingProjectNav
