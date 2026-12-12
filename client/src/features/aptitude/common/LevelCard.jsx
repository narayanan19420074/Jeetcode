import { Box, ButtonBase, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import { FONT_SIZES, FONT_WEIGHTS, FONTS, RADII_PX, SIZES } from '../../../app/design/designTokens';
import LevelProgressBar from './LevelProgressBar';
import { STATUS_LABEL, bestScore, levelStatus, levelSummary } from './levelStatus';

const badgeSx = (status) => (theme) => ({
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  width: SIZES.levelBadge,
  height: SIZES.levelBadge,
  borderRadius: RADII_PX.circle,
  fontFamily: FONTS.mono,
  fontWeight: FONT_WEIGHTS.bold,
  bgcolor: status === 'cleared' ? theme.palette.success.main : status === 'open' ? alpha(theme.palette.primary.main, 0.12) : 'action.hover',
  color: status === 'cleared' ? theme.palette.success.contrastText : status === 'open' ? 'primary.main' : 'text.disabled',
});

function LevelBadge({ status, levelNumber }) {
  return (
    <Box aria-hidden sx={badgeSx(status)}>
      {status === 'cleared' && <CheckRoundedIcon />}
      {status === 'locked' && <LockRoundedIcon fontSize="small" />}
      {status === 'open' && levelNumber}
    </Box>
  );
}

function LevelText({ pattern, status, levelNumber }) {
  return (
    <Box sx={{ minWidth: SIZES.flexShrinkMinWidth, flex: 1, textAlign: 'left' }}>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
        Level {levelNumber}{pattern.timeLimitMinutes ? ` · ${pattern.timeLimitMinutes} min` : ''}
      </Typography>
      <Typography sx={{ fontWeight: FONT_WEIGHTS.semibold, fontSize: FONT_SIZES.title, lineHeight: 1.3 }}>{pattern.title}</Typography>
      <Typography variant="body2" color="text.secondary">{levelSummary(pattern, status, levelNumber)}</Typography>
    </Box>
  );
}

const cardSx = (status, isCurrent) => (theme) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 1.5,
  width: SIZES.fill,
  p: 2,
  borderRadius: RADII_PX.card,
  border: '1px solid',
  borderColor: isCurrent ? 'primary.main' : 'divider',
  bgcolor: 'background.paper',
  opacity: status === 'locked' ? 0.65 : 1,
  '&:hover': { bgcolor: status === 'locked' ? 'background.paper' : theme.palette.action.hover },
  '&.Mui-focusVisible': { outline: '2px solid', outlineColor: 'primary.main', outlineOffset: 2 },
});

// One level as a single clickable card: the whole card opens the level, and a level that is still locked cannot be opened.
export default function LevelCard({ pattern, index, isCurrent, onOpen }) {
  const status = levelStatus(pattern);
  const levelNumber = index + 1;
  return (
    <ButtonBase
      disabled={status === 'locked'}
      onClick={() => onOpen(pattern)}
      aria-current={isCurrent ? 'step' : undefined}
      aria-label={`Level ${levelNumber}: ${pattern.title}. ${STATUS_LABEL[status]}`}
      sx={cardSx(status, isCurrent)}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <LevelBadge status={status} levelNumber={levelNumber} />
        <LevelText pattern={pattern} status={status} levelNumber={levelNumber} />
        {status !== 'locked' && <ChevronRightRoundedIcon color="action" aria-hidden />}
      </Box>
      {status !== 'locked' && <LevelProgressBar value={bestScore(pattern)} max={100} markPercent={pattern.passPercentage} label={`Best score for level ${levelNumber}`} />}
    </ButtonBase>
  );
}
