import i18n from 'i18next';
// import Backend from "i18next-xhr-backend";
// import detector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

i18n
  // .use(Backend)
  // .use(detector)
  .use(initReactI18next)
  .init({
    supportedLngs: ['zh', 'en'],
    // backend: {
    //   loadPath: "/locales/{{lng}}/{{ns}}.json",
    // },
    // ns: ["common"],
    // defaultNS: "common",
    fallbackLng: ['zh', 'en'],
    resources: {
      zh: {
        translation: {
          Welcome: '欢迎使用 ',
          Logout: '退出登录',
          // ... 你可以继续补充中文翻译
        },
      },
      en: {
        translation: {
          Welcome: 'Welcome to ',
          Logout: 'Logout',
        },
      },
    },
  });
