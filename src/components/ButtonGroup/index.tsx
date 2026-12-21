import { Flex, IconButton, Link } from "@radix-ui/themes";
import {
  RiGithubFill,
  RiInstagramLine,
  RiLinkedinFill,
  RiMailLine,
} from "@remixicon/react";
import { PROFILE } from "../../data/profile";

const SOCIAL_ITEMS = [
  {
    label: "LinkedIn",
    href: PROFILE.social.linkedin,
    icon: RiLinkedinFill,
    external: true,
  },
  {
    label: "GitHub",
    href: PROFILE.social.github,
    icon: RiGithubFill,
    external: true,
  },
  {
    label: "E-mail",
    href: `mailto:${PROFILE.email}`,
    icon: RiMailLine,
    external: false,
  },
  {
    label: "Instagram",
    href: PROFILE.social.instagram,
    icon: RiInstagramLine,
    external: true,
  },
];

export const ButtonGroup = () => {
  return (
    <Flex gap="3" align="center" justify="center" wrap="wrap">
      {SOCIAL_ITEMS.map(({ label, href, icon: Icon, external }) => (
        <Link
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          title={label}
        >
          <IconButton
            color="gray"
            variant="soft"
            size="3"
            style={{ cursor: "pointer" }}
            aria-label={label}
          >
            <Icon size={20} />
          </IconButton>
        </Link>
      ))}
    </Flex>
  );
};
