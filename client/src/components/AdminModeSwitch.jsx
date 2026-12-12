import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import { setViewMode } from '../app/uiSlice';
import { FONT_WEIGHTS } from '../app/design/designTokens';

// The mode follows the page: opening the admin console means admin mode, opening the normal app means user mode.
// The saved mode only decides where an admin lands after signing in.
export function useRememberMode(mode) {
  const dispatch = useDispatch();
  const saved = useSelector((state) => state.ui.viewMode);
  useEffect(() => {
    if (saved !== mode) dispatch(setViewMode(mode));
  }, [dispatch, saved, mode]);
}

// User | Admin switch in the admin console's top bar. "User" opens the app as a normal learner sees it.
export function AdminModeToggle() {
  const navigate = useNavigate();
  useRememberMode('admin');
  const handleChange = (_event, next) => {
    if (next === 'user') navigate('/dashboard');
  };
  return (
    <ToggleButtonGroup exclusive size="small" value="admin" onChange={handleChange} aria-label="View mode" sx={{ '& .MuiToggleButton-root': { textTransform: 'none', fontWeight: FONT_WEIGHTS.semibold, px: 1.5 } }}>
      <ToggleButton value="user" aria-label="User mode">User</ToggleButton>
      <ToggleButton value="admin" aria-label="Admin mode">Admin</ToggleButton>
    </ToggleButtonGroup>
  );
}
