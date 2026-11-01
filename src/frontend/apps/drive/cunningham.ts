import { cunninghamConfig } from "@gouvfr-lasuite/ui-components";
import deepMerge from "deepmerge";

const themesImages = {
  "anct-light": {
    favicon: "/assets/anct_favicon.png",
    logo: "/assets/anct_logo_beta.svg",
    "logo-icon": "/assets/anct_logo-icon.svg",
  },
  "dsfr-dark": {
    favicon: "/assets/favicon.png",
    logo: "/assets/logo_beta.svg",
    "logo-icon": "/assets/logo-icon_beta.svg",
  },
  "dsfr-light": {
    favicon: "/assets/favicon.png",
    logo: "/assets/logo_beta.svg",
    "logo-icon": "/assets/logo-icon_beta.svg",
  },
};

const getComponents = (theme: keyof typeof themesImages) => {
  return {
    datagrid: {
      "body--background-color-hover":
        "ref(contextuals.background.semantic.contextual.primary)",
    },
    favicon: {
      src: `'${themesImages[theme].favicon}'`,
    },
    logo: {
      src: `url('${themesImages[theme].logo}')`,
    },
    "logo-icon": {
      src: `url('${themesImages[theme]["logo-icon"]}')`,
    },
  };
};

const defaultConfig = deepMerge(cunninghamConfig, {
  themes: {
    "anct-light": {
      components: getComponents("anct-light"),
    },
    "dsfr-light": {
      components: getComponents("dsfr-light"),
    },
    "dsfr-dark": {
      components: getComponents("dsfr-dark"),
    },
  },
});

const config = defaultConfig;

export default config;
