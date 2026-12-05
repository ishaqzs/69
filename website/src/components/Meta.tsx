import { useTheme } from "@mui/material/styles";
import Head from "next/head";
import { useRouter } from "next/router";
import { SITE_NAME, BASE_PATH } from "../lib/constants";

const OG_SITE_NAMES: Record<string, string> = {
  en: "Isak Khan",
  no: "Isak Khan",
  ps: "ایساک خان",
  fa: "ایساک خان",
  zh: "伊萨克·汗",
};

export const Meta = () => {
  const theme = useTheme();
  const router = useRouter();
  const pathParts = router.asPath.split("?")[0].split("/").filter(Boolean);
  const firstPart = pathParts[0];
  const language = ["en", "no", "ps", "fa", "zh"].includes(firstPart)
    ? firstPart
    : "en";
  const siteName = OG_SITE_NAMES[language];

  return (
    <Head>
      <meta name="theme-color" content={theme.palette.background.default} />
      <meta name="description" content={SITE_NAME} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={language === "zh" ? "zh_CN" : language === "ps" ? "ps" : language === "fa" ? "fa_IR" : language === "no" ? "nb_NO" : "en_US"} />
    </Head>
  );
};
