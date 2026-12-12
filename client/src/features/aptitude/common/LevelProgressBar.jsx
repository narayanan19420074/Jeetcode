import { Box } from '@mui/material';
import { RADII_PX, SIZES } from '../../../app/design/designTokens';

// Static progress bar (no animation). `markPercent` draws the pass mark of a level on the bar.
export default function LevelProgressBar({ value, max, label, markPercent }) {
  const percent = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <Box
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      sx={{ position: 'relative', height: SIZES.progressBarHeight, borderRadius: RADII_PX.pill, bgcolor: 'action.hover', overflow: 'hidden' }}
    >
      <Box sx={{ width: `${percent}%`, height: SIZES.fill, bgcolor: 'primary.main' }} />
      {markPercent != null && <Box aria-hidden sx={{ position: 'absolute', top: 0, bottom: 0, left: `${markPercent}%`, borderLeft: '2px solid', borderColor: 'text.primary', opacity: 0.5 }} />}
    </Box>
  );
}
