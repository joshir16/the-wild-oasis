import { useThemeContext } from "../features/context/themeContext";

function Logo() {
  const { isDarkMode } = useThemeContext();

  const src = isDarkMode ? "/logo-dark.png" : "/logo-light.png";

  return (
    <div className="flex items-center justify-center">
      <img src={src} alt="Logo" className="h-24 w-auto" />
    </div>
  );
}

export default Logo;
