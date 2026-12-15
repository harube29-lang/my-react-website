import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

/* ── 모든 페이지 오른쪽 아래: 맨 위로 / 맨 아래로 버튼 ──
   맨 위에서는 ↑ 숨김, 맨 아래에서는 ↓ 숨김 */
const EDGE = 120

const RoundButton = ({ label, onClick, visible, children }) => (
  <Box
    component="button"
    type="button"
    onClick={onClick}
    aria-label={label}
    tabIndex={visible ? 0 : -1}
    sx={{
      width: { xs: 44, md: 48 }, height: { xs: 44, md: 48 },
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      borderRadius: '50%', cursor: 'pointer', p: 0,
      bgcolor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)',
      border: '1px solid #E5E7EB', color: '#111827',
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
      opacity: visible ? 1 : 0, visibility: visible ? 'visible' : 'hidden',
      transform: visible ? 'none' : 'scale(0.8)',
      transition: 'opacity 0.25s ease, visibility 0.25s ease, transform 0.25s ease, border-color 0.2s ease, color 0.2s ease',
      '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
      '&:focus-visible': { outline: '2px solid #FF7A00', outlineOffset: 2 },
    }}
  >
    {children}
  </Box>
)

const ScrollButtons = () => {
  const { pathname } = useLocation()
  const [atTop, setAtTop] = useState(true)
  const [atBottom, setAtBottom] = useState(false)

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement
      setAtTop(window.scrollY < EDGE)
      setAtBottom(window.innerHeight + window.scrollY >= doc.scrollHeight - EDGE)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    /* 페이지 이동 직후·이미지 로딩으로 길이가 바뀌는 경우 대비 */
    const timer = setTimeout(update, 600)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      clearTimeout(timer)
    }
  }, [pathname])

  /* 작업물 상세 페이지 모바일: 아래 모서리의 이전/다음 화살표 위로 비켜 줌 */
  const isDetail = /^\/projects\/[^/]+/.test(pathname)

  return (
    <Box
      sx={{
        position: 'fixed', zIndex: 1100,
        right: { xs: 12, md: 24 },
        bottom: { xs: isDetail ? 72 : 16, md: 24 },
        display: 'flex', flexDirection: 'column', gap: 1,
      }}
    >
      <RoundButton label="맨 위로" visible={!atTop} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <KeyboardArrowUpIcon />
      </RoundButton>
      <RoundButton label="맨 아래로" visible={!atBottom}
        onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })}>
        <KeyboardArrowDownIcon />
      </RoundButton>
    </Box>
  )
}

export default ScrollButtons
