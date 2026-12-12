import { Box } from '@mui/material';
import LevelCard from './LevelCard';

// The levels of the open section, in learning order. Every card is one button, so keyboard and screen-reader users reach levels in the same order.
export default function LevelList({ patterns, currentIndex, onOpen }) {
  return (
    <Box component="ol" sx={{ display: 'grid', gap: 1.5, m: 0, p: 0, listStyle: 'none' }}>
      {patterns.map((pattern, index) => (
        <li key={pattern._id}>
          <LevelCard pattern={pattern} index={index} isCurrent={index === currentIndex} onOpen={onOpen} />
        </li>
      ))}
    </Box>
  );
}
