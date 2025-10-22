// import { RefineThemes } from "@refinedev/antd";
import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import useTheme, { ThemeProvider } from '@/hooks/useTheme';
import { getThemeConfig } from '@/theme';

type ColorModeContextType = {
  mode: string;
  setMode: (mode: string) => void;
};

export const ColorModeContext = createContext<ColorModeContextType>({} as ColorModeContextType);

export const ColorModeContextProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const { themeMode, colorName } = useTheme();

  const colorModeFromLocalStorage = localStorage.getItem('colorMode');
  const isSystemPreferenceDark = window?.matchMedia('(prefers-color-scheme: dark)').matches;

  const systemPreference = isSystemPreferenceDark ? 'dark' : 'light';
  const [mode, setMode] = useState(colorModeFromLocalStorage || systemPreference);

  useEffect(() => {
    window.localStorage.setItem('colorMode', mode);
  }, [mode]);

  const setColorMode = useCallback((): void => {
    if (mode === 'light') {
      setMode('dark');
    } else {
      setMode('light');
    }
  }, [mode, setMode]);

  const value = useMemo(() => ({ setMode: setColorMode, mode }), [mode, setColorMode]);
  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider>
        <ConfigProvider
          locale={zhCN}
          // you can change the theme colors here. example: ...RefineThemes.Magenta,
          // theme={{
          //   ...RefineThemes.Blue,
          //   algorithm: mode === "light" ? defaultAlgorithm : darkAlgorithm,
          // }}
          theme={getThemeConfig(themeMode, colorName)}
        >
          {children}
        </ConfigProvider>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};
