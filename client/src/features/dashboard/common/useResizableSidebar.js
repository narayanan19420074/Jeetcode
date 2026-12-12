import { useCallback, useLayoutEffect, useState } from 'react';
import { SIZES } from '../../../app/design/designTokens';
import useStoredValue from './useStoredValue';

const STORAGE_KEY = 'jc.dashboard.sidebarWidth';
const { sidebar, sidebarResize } = SIZES.desktopFrame;
const MIN_WIDTH = sidebar.lg;

const clamp = (value, max) => Math.min(Math.max(value, MIN_WIDTH), max);

// Width of the page grid, re-measured on resize, because the 40% limit is relative to it.
function useFrameWidth(frameRef, enabled) {
  const [frameWidth, setFrameWidth] = useState(0);
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!enabled || !frame) return undefined;
    const measure = () => setFrameWidth(frame.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [frameRef, enabled]);
  return frameWidth;
}

function useWidthActions(maxWidth, draftWidth, setDraftWidth, store) {
  const changeWidth = useCallback((next) => setDraftWidth(clamp(next, maxWidth)), [maxWidth, setDraftWidth]);
  const commitWidth = useCallback(() => {
    if (draftWidth !== null) store(String(draftWidth));
    setDraftWidth(null);
  }, [draftWidth, setDraftWidth, store]);
  const saveWidth = useCallback((next) => store(String(clamp(next, maxWidth))), [store, maxWidth]);
  const resetWidth = useCallback(() => {
    store(String(MIN_WIDTH));
    setDraftWidth(null);
  }, [store, setDraftWidth]);
  return { changeWidth, commitWidth, saveWidth, resetWidth };
}

// Learners can widen the Dashboard sidebar by dragging its edge, up to 40% of the page. The size is remembered on this device.
// Once the sidebar is wider than the default, the right rail (streak and calendar) is hidden so the page keeps enough room for the content.
export default function useResizableSidebar(frameRef, enabled, storageKey = STORAGE_KEY) {
  const [stored, store] = useStoredValue(storageKey);
  const [draftWidth, setDraftWidth] = useState(null);
  const frameWidth = useFrameWidth(frameRef, enabled);
  const maxWidth = Math.max(MIN_WIDTH, Math.floor(frameWidth * sidebarResize.maxShare));
  const width = enabled ? clamp(draftWidth ?? (Number(stored) || MIN_WIDTH), maxWidth) : MIN_WIDTH;
  const actions = useWidthActions(maxWidth, draftWidth, setDraftWidth, store);
  return {
    ...actions,
    width,
    minWidth: MIN_WIDTH,
    maxWidth,
    isDragging: draftWidth !== null,
    isWidened: enabled && width > sidebarResize.railHideAbove,
  };
}
