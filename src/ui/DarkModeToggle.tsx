import { Button } from "@cassini-ui/react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import { useThemeContext } from "../features/context/themeContext";

export default function DarkModeToggle() {
  const { isDarkMode, toggleTheme } = useThemeContext();

  return (
    <Button
      type="button"
      variant="secondary"
      size="icon"
      onClick={toggleTheme}
      aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDarkMode ? <HiOutlineSun /> : <HiOutlineMoon />}
    </Button>
  );
}
