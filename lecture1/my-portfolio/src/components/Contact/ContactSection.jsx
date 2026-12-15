import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import ContactInfo from './ContactInfo'
import { EYEBROW_SX } from '../../theme'

const ContactSection = () => {
  return (
    <Box
      id="contact"
      component="section"
      sx={{
        bgcolor: '#F9FAFB',
        py: { xs: 8, sm: 12, md: 15 },
        px: { xs: 2.5, sm: 5, md: 8 },
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>

        {/* 헤더 */}
        <Box sx={{ mb: { xs: 4, md: 7 } }}>
          <Typography
            variant="caption"
            sx={{ color: 'primary.main', ...EYEBROW_SX, display: 'block', mb: 1 }}
          >
            Contact
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontWeight: 700, color: '#111827', fontSize: { xs: '1.6rem', sm: '2.3rem', md: '2.75rem' }, lineHeight: 1.2, wordBreak: 'keep-all' }}
          >
            연락하기
          </Typography>
        </Box>

        {/* 연락처 */}
        <Paper
          elevation={0}
          sx={{ p: 0, borderRadius: 3, bgcolor: 'transparent' }}
        >
          <ContactInfo />
        </Paper>

      </Box>
    </Box>
  )
}

export default ContactSection
