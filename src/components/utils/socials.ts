import type { SocialVal } from "@content/model/person";

import type { IconKey } from "@ui/utils/icon";

export type SocialConfig = {
  type: SocialVal;
  hrefFn: (val: string) => string;
  icon: IconKey;
  a11yLabel: string;
};

/** How each social field on a person renders as an icon link. */
export const socialConfigMap: Record<SocialVal, SocialConfig> = {
  linkedIn: {
    type: "linkedIn",
    hrefFn: (val) => val,
    icon: "linkedIn",
    a11yLabel: "Linked In profile",
  },
  email: {
    type: "email",
    hrefFn: (val) => `mailto:${val}`,
    icon: "envelope",
    a11yLabel: "Email",
  },
};
