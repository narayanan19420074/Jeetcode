import { useRef } from 'react';
import { Box, Container, useMediaQuery, useTheme } from '@mui/material';
import { BORDER_WIDTHS, LAYOUT_SPACING, SIZES } from '../app/design/designTokens';
import useResizableSidebar from '../features/dashboard/common/useResizableSidebar';
import SidebarResizeHandle from '../features/dashboard/desktop/SidebarResizeHandle';

const { sidebar, rail, stickyTop } = SIZES.desktopFrame;
const SIDE_PADDING_UNITS = 3;

// Same grid as the Dashboard: left column, content, right column. The right column only shows from the lg breakpoint.
const gridSx = (hasRight, leftWidth, isDragging) => ({
  position: 'relative',
  display: 'grid',
  columnGap: { md: 3, lg: 0 },
  alignItems: 'stretch',
  gridTemplateColumns: {
    md: `${sidebar.md}px minmax(0, 1fr)`,
    lg: `${leftWidth}px minmax(0, 1fr)${hasRight ? ` ${rail}px` : ''}`,
  },
  // No animation while dragging, otherwise the edge would trail behind the pointer.
  transition: isDragging ? 'none' : undefined,
});

// A side column with the same hairline and inner padding as the Dashboard's. The hairline runs the full height of
// the page; the content inside stays in view while the page scrolls.
function SidePane({ side, children }) {
  const isLeft = side === 'left';
  return (
    <Box
      component="aside"
      sx={{
        display: isLeft ? { xs: 'none', md: 'block' } : { xs: 'none', lg: 'block' },
        minWidth: SIZES.flexShrinkMinWidth,
        [isLeft ? 'pr' : 'pl']: { lg: SIDE_PADDING_UNITS },
        [isLeft ? 'borderRight' : 'borderLeft']: `${BORDER_WIDTHS.thin}px solid`,
        borderColor: 'divider',
      }}
    >
      <Box sx={{ position: 'sticky', top: stickyTop }}>{children}</Box>
    </Box>
  );
}

// Desktop page frame shared by every page with side columns (Dashboard layout values: page width, margins, column
// widths, hairlines). `left` and `right` are optional; the content always sits in the middle.
// A page that passes `resizeStorageKey` lets the learner drag the left column wider on large screens (up to 40% of the page);
// the width is remembered on this device under that key.
export default function DesktopPageFrame({ left, right, resizeStorageKey, children }) {
  const gridRef = useRef(null);
  const isLg = useMediaQuery(useTheme().breakpoints.up('lg'));
  const isResizable = Boolean(left && resizeStorageKey) && isLg;
  const resize = useResizableSidebar(gridRef, isResizable, resizeStorageKey);
  return (
    <Container maxWidth={false} sx={{ maxWidth: SIZES.dashboardMaxWidth, py: 3, px: 3 }}>
      <Box ref={gridRef} sx={gridSx(Boolean(right), resize.width, resize.isDragging)}>
        {left ? <SidePane side="left">{left}</SidePane> : <Box />}
        {isResizable && <SidebarResizeHandle resize={resize} />}
        <Box sx={{ minWidth: SIZES.flexShrinkMinWidth, px: LAYOUT_SPACING.frameContentGutter }}>{children}</Box>
        {right && <SidePane side="right">{right}</SidePane>}
      </Box>
    </Container>
  );
}
