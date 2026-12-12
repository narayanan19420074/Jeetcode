import { useNavigate } from 'react-router-dom';
import { Alert, Box, CircularProgress, Typography } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { SIZES } from '../../../app/design/designTokens';
import LevelList from '../common/LevelList';

// The levels of the open section as a list, tinted with the section's colour.
export default function LevelMap({ page }) {
  const navigate = useNavigate();
  const { loading, error, trackPatterns, currentIndex, trackTheme } = page;
  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}><CircularProgress size={28} /></Box>;
  return (
    <Box sx={{ maxWidth: SIZES.readingMaxWidth, width: SIZES.fill }}>
      <Typography component="h2" variant="h5" sx={{ mb: 2 }}>Levels</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {trackPatterns.length === 0 ? (
        <Typography color="text.secondary" sx={{ py: 6 }}>No levels in this section yet.</Typography>
      ) : (
        <ThemeProvider theme={trackTheme}>
          <LevelList patterns={trackPatterns} currentIndex={currentIndex} onOpen={(pattern) => navigate(`/aptitude/${pattern.slug}`)} />
        </ThemeProvider>
      )}
    </Box>
  );
}
