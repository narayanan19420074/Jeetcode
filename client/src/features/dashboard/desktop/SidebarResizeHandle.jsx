import { Box } from '@mui/material';
import { MOTION, SIZES, Z_INDEX } from '../../../app/design/designTokens';

const { handle, keyStep, line } = SIZES.desktopFrame.sidebarResize;

const handleSx = (left, isDragging) => ({
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: `calc(${left}px - ${handle / 2}px)`,
  width: handle,
  cursor: 'col-resize',
  touchAction: 'none',
  zIndex: Z_INDEX.raised,
  outline: 'none',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: `calc(50% - ${line / 2}px)`,
    width: line,
    bgcolor: 'primary.main',
    opacity: isDragging ? 1 : 0,
    transition: `opacity ${MOTION.fast}ms`,
  },
  '&:hover::after, &:focus-visible::after': { opacity: 1 },
});

// Keyboard and screen-reader support for the grip (WCAG 2.1: every pointer action needs a keyboard alternative).
const arrowKeyDelta = { ArrowLeft: -keyStep, ArrowRight: keyStep };

function useResizeHandlers({ width, changeWidth, commitWidth, saveWidth, resetWidth }) {
  const startDrag = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const startX = event.clientX;
    const startWidth = width;
    event.currentTarget.onpointermove = (move) => changeWidth(startWidth + move.clientX - startX);
  };
  const endDrag = (event) => {
    event.currentTarget.onpointermove = null;
    commitWidth();
  };
  const handleKeyDown = (event) => {
    if (event.key === 'Home') resetWidth();
    else if (arrowKeyDelta[event.key]) {
      event.preventDefault();
      saveWidth(width + arrowKeyDelta[event.key]);
    }
  };
  return { onPointerDown: startDrag, onPointerUp: endDrag, onPointerCancel: endDrag, onDoubleClick: resetWidth, onKeyDown: handleKeyDown };
}

// Drag grip on the right edge of the Dashboard sidebar. Double click (or Home) restores the default width.
export default function SidebarResizeHandle({ resize }) {
  const { width, minWidth, maxWidth, isDragging } = resize;
  return (
    <Box
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize sidebar"
      aria-valuemin={minWidth}
      aria-valuemax={maxWidth}
      aria-valuenow={width}
      tabIndex={0}
      {...useResizeHandlers(resize)}
      sx={handleSx(width, isDragging)}
    />
  );
}
