import { colors } from "@/constants/Colors";
import { useTheme } from "@/context/ThemeContext";

export const useThemColors = () => {
  const { currentTheme } = useTheme();
  return colors[currentTheme];
};
