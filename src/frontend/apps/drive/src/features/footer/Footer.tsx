import { Footer as UIKitFooter } from "@gouvfr-lasuite/ui-components";
import { useConfig } from "@/features/config/ConfigProvider";
import { splitLocaleCode } from "@/features/i18n/utils";
import { useTranslation } from "react-i18next";

export const Footer = () => {
  const { config } = useConfig();
  const { i18n } = useTranslation();
  const footerCustomization = config?.theme_customization?.footer;

  if (!footerCustomization) {
    return null;
  }

  const language = splitLocaleCode(i18n.language).language;
  const footerProps = {
    ...footerCustomization.default,
    ...(footerCustomization[language] ?? {}),
  };

  return <UIKitFooter {...footerProps} />;
};
