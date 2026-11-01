import { LaGaufreV2 } from "@gouvfr-lasuite/ui-components";
import React from "react";

import { useConfig } from "@/features/config/ConfigProvider";
import { WaffleType } from "@/features/drivers/types";

const LaGaufreV2Fixed = LaGaufreV2 as React.ComponentType<WaffleType>;

export const Gaufre = () => {
  const { config } = useConfig();
  const waffleConfig = config?.theme_customization?.waffle;

  if (!waffleConfig?.apiUrl && !waffleConfig?.data) {
    return null;
  }

  return <LaGaufreV2Fixed {...waffleConfig} />;
};
