import { useState } from 'react';
import { saveTheme, savedTheme } from '../theme/theme.js';

export function ThemeToggle() {
  const [theme, setTheme] = useState(savedTheme);
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      className="masthead__toggle"
      onClick={() => {
        saveTheme(next);
        setTheme(next);
      }}
    >
      {next === 'light' ? 'Light' : 'Dark'}
    </button>
  );
}
