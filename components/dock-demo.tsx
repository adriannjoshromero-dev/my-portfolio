import React from "react";
import { IoLogoGithub, IoLogoLinkedin, IoMail } from "react-icons/io5";

import { Dock, DockIcon } from "@/components/dock";
import { siteConfig } from "@/config/site";

/** Set to `false` when you want GitHub, LinkedIn, and email links active again. */
const SOCIAL_DOCK_DISABLED = true;

export type IconProps = React.HTMLAttributes<SVGElement>;

export function DockDemo() {
  return (
    <button className="self-end" onMouseDown={(e) => e.stopPropagation()}>
      <Dock>
        <DockIcon
          disabled={SOCIAL_DOCK_DISABLED}
          tooltip="GitHub"
          url={siteConfig.links.github}
        >
          <IoLogoGithub className="h-5 w-5" />
        </DockIcon>
        <DockIcon
          disabled={SOCIAL_DOCK_DISABLED}
          tooltip="LinkedIn"
          url={siteConfig.links.linkedin}
        >
          <IoLogoLinkedin className="h-5 w-5" />
        </DockIcon>
        <DockIcon
          disabled={SOCIAL_DOCK_DISABLED}
          tooltip="Email"
          url={siteConfig.links.email}
        >
          <IoMail className="h-5 w-5" />
        </DockIcon>
      </Dock>
    </button>
  );
}
