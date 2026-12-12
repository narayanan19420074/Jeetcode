import { cloneElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Stack, Typography } from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useLibraryCardSx } from '../../dashboard/components/libraryCardStyles';
import LevelProgressBar from '../common/LevelProgressBar';
import { LIB_TRACKING, libSectionTitleSx } from '../../dashboard/components/libraryStyle';
import { FONT_SIZES, FONT_WEIGHTS, RADII_PX, SIZES } from '../../../app/design/designTokens';

function CardHeading({ track }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      {cloneElement(track.icon, { sx: { fontSize: FONT_SIZES.display, flexShrink: 0 } })}
      <Typography component="h1" sx={{ ...libSectionTitleSx, minWidth: SIZES.flexShrinkMinWidth, overflowWrap: 'anywhere' }}>{track.label}</Typography>
    </Stack>
  );
}

// Solid blue pill on the card: the one button that jumps to the current level.
function ContinueButton({ label, onClick }) {
  return (
    <Button fullWidth disableElevation onClick={onClick} startIcon={<PlayArrowRoundedIcon />} sx={{ height: SIZES.filterPillHeight, borderRadius: RADII_PX.pill, textTransform: 'none', fontWeight: FONT_WEIGHTS.medium, fontSize: FONT_SIZES.subheading, letterSpacing: LIB_TRACKING, bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main', filter: 'brightness(0.92)' } }}>
      {label}
    </Button>
  );
}

const actionLabel = (cleared, total) => (cleared === 0 ? 'Start' : cleared >= total ? 'Review' : 'Continue');

// Open section as the same card as "Your progress" on the Problems page: ring and one action.
export default function AptitudeSummary({ track, trackPatterns, cleared, currentIndex, loading }) {
  const navigate = useNavigate();
  const cardSx = useLibraryCardSx();
  const total = trackPatterns.length;
  const current = trackPatterns[currentIndex];
  return (
    <Box component="section" aria-label={`${track.label} progress`} sx={cardSx}>
      <CardHeading track={track} />
      {!loading && total > 0 && (
        <Box sx={{ display: 'grid', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">{cleared} of {total} levels cleared</Typography>
          <LevelProgressBar value={cleared} max={total} label="Levels cleared" />
        </Box>
      )}
      {!loading && total > 0 && <ContinueButton label={actionLabel(cleared, total)} onClick={() => current && navigate(`/aptitude/${current.slug}`)} />}
    </Box>
  );
}
