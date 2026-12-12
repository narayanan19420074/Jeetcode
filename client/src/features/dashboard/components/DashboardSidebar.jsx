import { useState } from 'react';
import { Box, Tooltip } from '@mui/material';
import LibraryBooksRoundedIcon from '@mui/icons-material/LibraryBooksRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import MilitaryTechRoundedIcon from '@mui/icons-material/MilitaryTechRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import LeaderboardRoundedIcon from '@mui/icons-material/LeaderboardRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import ExpandLessRoundedIcon from '@mui/icons-material/ExpandLessRounded';
import { NameDialog } from './ListDialogs';
import { ListsHeader, NavButton, SectionLabel } from './SidebarParts';
import { COLOR_PALETTE, FONT_SIZES } from '../../../app/design/designTokens';

// Two groups keep the sidebar short to scan. My stats and Plans live in the account menu of the top bar.
export const NAV_GROUPS = [
  {
    label: 'Practice',
    items: [
      { view: 'library', label: 'Library', icon: LibraryBooksRoundedIcon },
      { view: 'explore', label: 'Explore', icon: ExploreRoundedIcon },
      { view: 'plans', label: 'Study Plan', icon: SchoolRoundedIcon },
    ],
  },
  {
    label: 'Compete',
    items: [
      { view: 'contest', label: 'Contest', icon: MilitaryTechRoundedIcon },
      { view: 'leaderboard', label: 'Leaderboard', icon: LeaderboardRoundedIcon },
      { view: 'quests', label: 'Quests', icon: EmojiEventsRoundedIcon },
    ],
  },
];

// Lists beyond this number are folded away until the learner asks for them. The open list always stays visible.
const COLLAPSED_LIST_COUNT = 3;

// Same blue star as the Favorites card on the phone home.
const FAVORITE_STAR = COLOR_PALETTE.custom.blue3F8CE8;

function NavGroups({ view, onView }) {
  return NAV_GROUPS.map((group) => (
    <Box key={group.label} component="section" aria-label={group.label}>
      <SectionLabel>{group.label}</SectionLabel>
      {group.items.map(({ view: itemView, label, icon }) => (
        <NavButton key={itemView} active={view === itemView} icon={icon} label={label} onClick={() => onView(itemView)} />
      ))}
    </Box>
  ));
}

export function ListButtons({ lists, view, activeListId, onSelectList }) {
  return lists.map((l) => {
    const isFavorite = l.id === 'favorite';
    return (
      <NavButton
        key={l.id}
        active={view === 'list' && activeListId === l.id}
        icon={isFavorite ? StarRoundedIcon : ListAltRoundedIcon}
        accent={isFavorite ? FAVORITE_STAR : undefined}
        label={l.name}
        count={l.items.length}
        onClick={() => onSelectList(l.id)}
        trailing={
          isFavorite ? (
            <Tooltip title="Lists are saved on this device">
              <LockRoundedIcon sx={{ fontSize: FONT_SIZES.body, color: 'text.disabled' }} />
            </Tooltip>
          ) : null
        }
      />
    );
  });
}

function visibleLists(lists, expanded, activeListId) {
  if (expanded || lists.length <= COLLAPSED_LIST_COUNT) return lists;
  const firstLists = lists.slice(0, COLLAPSED_LIST_COUNT);
  const openList = lists.find((list) => list.id === activeListId);
  return openList && !firstLists.includes(openList) ? [...firstLists.slice(0, COLLAPSED_LIST_COUNT - 1), openList] : firstLists;
}

function MyLists({ lists, maxLists, view, activeListId, onSelectList, onCreate }) {
  const [expanded, setExpanded] = useState(false);
  const shown = visibleLists(lists, expanded, activeListId);
  const hiddenCount = lists.length - shown.length;
  return (
    <>
      <ListsHeader atLimit={lists.length >= maxLists} onCreate={onCreate} />
      <ListButtons lists={shown} view={view} activeListId={activeListId} onSelectList={onSelectList} />
      {lists.length > COLLAPSED_LIST_COUNT && (
        <NavButton dense icon={expanded ? ExpandLessRoundedIcon : ExpandMoreRoundedIcon} label={expanded ? 'Show fewer lists' : `Show ${hiddenCount} more`} onClick={() => setExpanded(!expanded)} />
      )}
    </>
  );
}

// Desktop: vertical rail. Every entry opens in the main area. Phones reach the same sections from the navigation menu.
export default function DashboardSidebar({ view, activeListId, lists, onView, onSelectList, onCreateList, maxLists }) {
  const [creating, setCreating] = useState(false);

  const createList = (name) => {
    const id = onCreateList(name);
    if (!id) return false;
    onSelectList(id);
    return true;
  };

  return (
    <>
      <Box component="nav" aria-label="Dashboard sections" sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', gap: 0 }}>
        <NavGroups view={view} onView={onView} />
        <MyLists lists={lists} maxLists={maxLists} view={view} activeListId={activeListId} onSelectList={onSelectList} onCreate={() => setCreating(true)} />
      </Box>
      <NameDialog open={creating} title="Create a list" confirmLabel="Create" onClose={() => setCreating(false)} onConfirm={createList} />
    </>
  );
}
