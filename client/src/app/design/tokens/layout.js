// Layout tokens: breakpoints, spacing, radii and component sizes.
// Re-exported by app/design/designTokens.js: import from there, not from this file.

// ---------------------------------------------------------------- breakpoints
// Mobile is everything below `md`; desktop is `md` and up. This matches theme.breakpoints.down('md').
export const BREAKPOINTS = { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 };

// ---------------------------------------------------------------- spacing
// One spacing unit feeds theme.spacing(n). Use multiples (sx={{ p: 2 }} = 16px) instead of pixel values.
export const SPACING = { unit: 8, compactUnit: 7 };

// Named layout gaps, in spacing units, for page-level rhythm. Mobile gutters are tighter than desktop.
export const LAYOUT_SPACING = {
  pageGutter: { xs: 2, md: 3 },
  sectionGap: { xs: 3, md: 4 },
  cardPadding: { xs: 2, md: 2.5 },
  stackGap: { xs: 1.5, md: 2 },
  // Space on each side of the middle column of a desktop page that has side columns, so the content never touches the hairlines.
  frameContentGutter: { xs: 0, lg: 3 },
};

// ---------------------------------------------------------------- shape
// Radii in pixels. Pick the role, not a number: badge (tiny tags), control (buttons, inputs, list rows, panels),
// card, dialog and pill (filter chips, tags, avatars). The theme shape uses `control`, so a numeric
// `borderRadius: 1` in an sx prop equals one control radius; prefer a role from this list instead.
export const RADII = { badge: 4, control: 8, card: 12, dialog: 16, pill: 999 };

// The same radii as CSS pixel strings for sx props. A bare number in sx is multiplied by the theme shape
// (`borderRadius: 2` = 16px), while a string is used exactly as written, so components pass `RADII_PX.card`.
export const RADII_PX = {
  ...Object.fromEntries(Object.entries(RADII).map(([role, value]) => [role, `${value}px`])),
  // Square corners (used to drop the card radius on phones) and fully round shapes (dots, avatars).
  square: '0px',
  circle: '50%',
};

// ---------------------------------------------------------------- sizing
export const SIZES = {
  // WCAG 2.5.5 / Material: minimum touch target on phones.
  touchTarget: 44,
  controlHeight: { mobile: 44, desktop: 36 },
  iconButton: { mobile: 40, desktop: 32 },
  appBarHeight: { mobile: 56, desktop: 64 },
  bottomNavHeight: 64,
  // Icon pill of one bottom navigation tab.
  bottomNavTabIcon: { width: 64, height: 32 },
  iconSize: { small: 18, medium: 24, large: 28 },
  chipIconSize: 16,
  // Rows and chips: one height per role so lists, sidebars and filter bars line up across pages.
  listRowHeight: 44,
  listRowHeightDense: 36,
  navItemHeight: 40,
  // Compact sidebar row, for long lists such as the problem topics.
  navItemHeightDense: 32,
  // Search box of the Problems page: centred, wider and taller than the toolbar search elsewhere.
  problemSearchMaxWidth: 640,
  problemSearchHeight: 52,
  // Most of a sidebar column that the saved lists may take before they scroll on their own.
  sidebarListsMaxHeight: '35%',
  // Thickness of the bottom border that marks the active navigation link.
  navActiveIndicator: 2,
  // Top bar on phones, and the rows and tiles of the phone menu and account dropdown.
  navbarHeightPhone: 60,
  menuRowHeight: 48,
  navAvatar: 34,
  accountMenuMinWidth: { desktop: 220, mobile: 288 },
  drawerWidth: 'min(88vw, 360px)',
  // Admin console: fixed sidebar column on desktop, and the icon column of each sidebar link.
  adminSidebarWidth: 240,
  adminNavIconWidth: 36,
  // Admin console on phones (Material navigation drawer): height of one destination row, which is also the pill-shaped
  // active indicator behind it.
  adminDrawerRow: 56,
  viewportHeight: '100dvh',
  // Lets a flex child shrink below its content width so long text can truncate with an ellipsis.
  flexShrinkMinWidth: 0,
  // Same for a scrolling pane inside a flex or grid layout: it may shrink below its content height and scroll.
  flexShrinkMinHeight: 0,
  // Full width or height of the parent (cards in a grid row, buttons that fill their container).
  fill: '100%',
  // Fake browser frame around the landing page screenshots: title bar height and window dot size.
  browserBarHeight: 22,
  browserDot: 7,
  // Maximum width of a section heading block on the landing page.
  headingMaxWidth: { default: 680, narrow: 560 },
  // Width of the sign in and sign up cards.
  authCardWidth: 340,
  // One cell of the contest countdown (days, hours, minutes, seconds).
  countdownCell: 52,
  // Code visualizer (workspace dialog): dialog size, the code pane height on phones, the line-number column and
  // the smallest box a value is drawn in.
  codeVisualizer: { dialogMaxWidth: 1240, dialogHeight: '90dvh', phoneCodeHeight: '32dvh', lineNumberColumn: 44, valueBox: 28, speedSelect: 96, outputMaxHeight: '40%' },
  // Course lesson page: the topics and exercises columns scroll on their own inside the window, below the sticky top.
  courseWorkspace: { paneMaxHeight: 'calc(100dvh - 108px)' },
  filterPillHeight: 40,
  // Category tabs of the community feed and the search field of the phone top bars (same height as the LinkedIn app).
  compactPillHeight: 32,
  phoneSearchHeight: 40,
  // Thin progress bar in the cards of the Exams page.
  progressBarHeight: 6,
  // Aptitude level list: the round number / status badge at the start of a level card.
  levelBadge: 40,
  // Progress track under the centred title of a phone Library page (topic and lesson pages).
  phoneProgressTrackWidth: 162,
  phonePageMaxWidth: 640,
  // Thin scrollbar of a side card whose rows scroll (visible only while the pointer is over it).
  hoverScrollbar: 8,
  // Profile picture of a member on the progress bar of a study plan card.
  progressAvatar: 28,
  // Profile picture in a Friends / Messages chat-list row (also the size of the profile button laid over it).
  chatListAvatar: 44,
  // Toolbar at the top of the desktop Community page: the widest the search field grows, the tallest its results
  // list gets before it scrolls.
  communityToolbar: { searchMaxWidth: 520, resultsMaxHeight: 440 },
  // Desktop Aptitude practice list: grid columns (status, star, question, level, solution) and the height of a loading row.
  practiceList: { columns: '72px 64px 1fr 120px 104px', skeletonRowHeight: 52 },
  chipHeight: 28,
  chipHeightSmall: 24,
  // The "You" tag next to the author name on community posts and comments.
  chipHeightTiny: 20,
  // `post` is the author photo on a feed post.
  // `xl` is the round photo on the Job profile top card; it overlaps the banner by half its height.
  avatar: { xs: 24, sm: 32, md: 40, post: 48, lg: 56, xl: 112 },
  // Coloured banner at the top of the Job profile.
  profileBannerHeight: 120,
  // Round reaction icon in the overlapping stack at the end of the row under a phone feed post.
  reactionBadge: 14,
  // Round unread count at the end of an inbox row.
  unreadBadge: 22,
  // Green online dot on the avatar of a conversation in the phone messages list.
  presenceDot: 14,
  contentMaxWidth: 1200,
  // Widest the dashboard grows (sidebar, content and streak rail together) on very large screens.
  dashboardMaxWidth: 1480,
  // Left column of a phone problem row: the difficulty tag above the solved marker.
  problemDifficultyColumn: 43,
  readingMaxWidth: 720,
  // Centred Plans page: widest it grows on phones and on wide screens.
  centeredPageMaxWidth: { phone: 640, desktop: 1040 },
  // Plans page: icon tile of the current plan card.
  planIconTile: 44,
  // My stats page: profile photo, list icon tile and the widest a submission status label grows.
  profileAvatar: 84,
  listTile: 52,
  statusLabelMaxWidth: 96,
  // One desktop page frame for every page with side columns (Dashboard, Problems, Aptitude, Community): the page
  // width is `dashboardMaxWidth`, the left column is `sidebar` (md / lg), the right column is `rail`, and the
  // columns stick `stickyTop` below the top of the window.
  // `sidebarResize` is the draggable Dashboard sidebar: it never grows past `maxShare` of the page width, the grip is
  // `handle` wide, one arrow key press moves it `keyStep`, and once it is wider than `railHideAbove` the right rail steps aside.
  desktopFrame: { sidebar: { md: 200, lg: 232 }, rail: 340, stickyTop: 84, sidebarResize: { maxShare: 0.4, handle: 12, keyStep: 16, railHideAbove: 260, line: 2 } },
  // Desktop "Create post" dialog and the docked messaging panel at the bottom right of the Community page.
  composeDialog: { width: 744, minHeight: 520 },
  messagingDock: { width: 320, height: 480 },
  // Widest a card (pair room invitation) grows inside a phone chat message.
  chatCardMaxWidth: 320,
  // One suggested member card in the horizontal strip between feed posts on phones.
  memberCardWidth: 168,
  // Right column of another member's Job profile on desktop (followers and more profiles).
  memberProfileSidebar: 320,
  // Banner of the profile card at the top of the Community left column.
  communityBannerHeight: 56,
  // Preview of an attached image on the compose screen.
  composeThumbnail: 80,
  // Bottom sheet that lists the comments of a feed post: its height, and the grab handle at its top edge.
  commentSheetHeight: '70dvh',
  sheetHandleWidth: 48,
  sheetHandleHeight: 4,
  // Tallest a bottom sheet of details may grow (the player sheet of the phone Leaderboard) before it scrolls.
  bottomSheetMaxHeight: '90dvh',
  // Page scrollbars: regular on desktop, slim on phones, thin for auto-hide panels.
  scrollbar: { regular: 10, slim: 4, thin: 6 },
  // Desktop Leaderboard (Dashboard, Leaderboard view). Filter pills match the Library pills; the table columns
  // (`statsCoding` shows Easy, Medium and Hard, `statsSingle` shows one count) are shared by the header and the rows.
  // Chat window opened from another member's Job profile on desktop.
  memberChatDialog: { width: 480, height: 680 },
  leaderboard: {
    pillHeight: 34,
    controlSize: 40,
    searchWidth: 240,
    headerIcon: 44,
    rankTile: 32,
    rowAvatar: 36,
    topAvatar: 64,
    panelAvatar: 56,
    tierIcon: 36,
    tierDot: 20,
    statsCoding: 108,
    statsSingle: 56,
    recentColumn: 48,
    pointsColumn: 72,
    accentBar: 3,
    progress: 8,
    // Thinner progress bar of the rank card at the top of the phone Leaderboard.
    compactProgress: 5,
    loadMoreDistance: 240,
    scrollSentinel: 1,
  },
};

// The photo of a feed post is always shown in this frame (square 1:1, the standard LinkedIn feed shape), so
// every post keeps the same layout. `outputWidth` is the pixel width of an image cropped to this frame before upload.
export const FEED_IMAGE_FRAME = { aspectRatio: '1 / 1', widthPerHeight: 1, outputWidth: 1080 };

// Embedded video players (lesson videos) keep the standard widescreen shape at every width.
export const VIDEO_ASPECT_RATIO = '16 / 9';
