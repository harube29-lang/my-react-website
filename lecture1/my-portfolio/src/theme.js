import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF7A00',
      dark: '#E66E00',
      light: '#FF9A3C',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#F04438',
      dark: '#D92D20',
      light: '#F97066',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F9FAFB',
      paper:   '#FFFFFF',
    },
    text: {
      primary:   '#111827',
      secondary: '#6B7280',
      disabled:  '#9CA3AF',
    },
    grey: {
      100: '#F9FAFB',
      200: '#F3F4F6',
      300: '#E5E7EB',
      400: '#D1D5DB',
      500: '#9CA3AF',
      600: '#6B7280',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },
    divider: '#E5E7EB',
  },

  typography: {
    fontFamily: '"Pretendard", "Inter", "Noto Sans KR", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, color: '#111827', lineHeight: 1.2 },
    h2: { fontWeight: 700, color: '#111827', lineHeight: 1.25 },
    h3: { fontWeight: 600, color: '#111827', lineHeight: 1.35 },
    body1: { fontWeight: 400, color: '#374151', lineHeight: 1.75, fontSize: '1.0625rem' },
    body2: { fontWeight: 400, color: '#6B7280', lineHeight: 1.6 },
    caption: { fontWeight: 400, color: '#6B7280', lineHeight: 1.5 },
    button: { fontWeight: 600, textTransform: 'none' },
  },

  shape: { borderRadius: 8 },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.9375rem',
          letterSpacing: 0,
        },
        containedPrimary: {
          backgroundColor: '#FF7A00',
          boxShadow: '0 2px 12px rgba(255,122,0,0.22)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: '#E66E00',
            boxShadow: '0 6px 20px rgba(255,122,0,0.30)',
            transform: 'translateY(-1px)',
          },
        },
        outlinedPrimary: {
          borderColor: '#FF7A00',
          color: '#FF7A00',
          borderWidth: '1.5px',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'rgba(255,122,0,0.05)',
            borderColor: '#E66E00',
            borderWidth: '1.5px',
            transform: 'translateY(-1px)',
          },
        },
        textPrimary: {
          color: '#FF7A00',
          transition: 'all 0.3s ease',
          '&:hover': { backgroundColor: 'rgba(255,122,0,0.05)' },
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: '#111827',
          boxShadow: 'none',
          borderBottom: '1px solid #E5E7EB',
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid #E5E7EB',
          boxShadow: 'none',
          backgroundColor: '#FFFFFF',
          transition: 'box-shadow 0.2s ease, transform 0.2s ease',
          '&:hover': {
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          },
        },
      },
    },

    MuiDivider: {
      styleOverrides: { root: { borderColor: '#E5E7EB' } },
    },

    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6, fontWeight: 500 },
      },
    },
  },
})

/* 제목 위 작은 영문(Portfolio, About Me …) — 로고 "kyoung"과 같은 세리프 이탤릭 */
export const EYEBROW_SX = {
  fontFamily: '"Cormorant Garamond", serif',
  fontStyle: 'italic',
  fontWeight: 600,
  fontSize: { xs: '1.2rem', md: '1.45rem' },
  letterSpacing: '0.01em',
  lineHeight: 1.2,
}

/* ── 사이트 공통 그리드 (8px 단위) ──
   콘텐츠 폭 1200px · 좌우 여백 20/40/64px → 1440 화면에서 모든 페이지가 왼쪽 120px 선에서 시작
   섹션 위아래 64/96/120px · 영문 소제목→제목 8px · 제목→내용 32/56px */
export default theme
