"use client";

import { Tab, Tabs } from "@heroui/react";
import { Responsive } from "react-grid-layout";
import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { HashLoader } from "react-spinners";

import { cn } from "@/lib/utils";
import AvatarTransition from "@/components/avatar";
import { DockDemo } from "@/components/dock-demo";
import { ThemeSwitch } from "@/components/theme-switch";
import MiniPic from "@/components/mini-pic";
import MapComponent from "@/components/map";
import { layouts, selectedCard } from "@/config/layout";
import { icons } from "@/config/icons";
import useWindowWidth from "@/hooks/useWindowWidth";

const LoadingPlaceholder = () => (
  <div className="w-full h-full flex justify-center items-center">
    <HashLoader color="#eef0f7" size={50} />
  </div>
);

const IconCloud = dynamic(() => import("@/components/icon-cloud"), {
  ssr: false,
  loading: LoadingPlaceholder,
});

const MiniModel = dynamic(
  () => import("@/components/mini").then((mod) => mod.MiniModel),
  {
    ssr: false,
    loading: LoadingPlaceholder,
  },
);

const CardStack = dynamic(() => import("@/components/card-stack"), {
  loading: LoadingPlaceholder,
});

interface HomeClientProps {
  photos: string[];
  avatarUrl: string;
  devUrl: string;
}

export default function HomeClient({
  photos,
  avatarUrl,
  devUrl,
}: HomeClientProps) {
  const { width, settled } = useWindowWidth();
  const [tabSelected, setTabSelected] = useState("all");
  const [show3D, setShow3D] = useState(false);

  const handleMiniClick = useCallback(() => {
    setShow3D(true);
  }, []);

  return (
    <div className="flex justify-center flex-col items-center">
      <Tabs
        aria-label="Portfolio sections"
        className="mb-2 md:mb-6 rounded-full"
        classNames={{
          cursor: "shadow-none",
          tabList:
            "bg-[#ece7e7] dark:bg-darkBg border-2 border-transparent dark:border-knight rounded-full",
        }}
        radius="full"
        selectedKey={tabSelected}
        onSelectionChange={(selected) => setTabSelected(selected as string)}
      >
        <Tab key="all" title="All" />
        <Tab key="about" title="About" />
        <Tab key="projects" title="Projects" />
      </Tabs>

      <Responsive
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        className={cn(
          "layout w-full h-full",
          settled ? "layout-settled" : "layout-initializing",
        )}
        cols={{ lg: 4, md: 4, sm: 2, xs: 2, xxs: 2 }}
        dragConfig={{ cancel: ".no-drag" }}
        layouts={layouts[tabSelected]}
        margin={[15, 15]}
        width={width}
      >
        <div
          key="avatar"
          className={cn(
            "bg-white dark:bg-darkBg border-2 border-transparent dark:border-knight cursor-grab active:cursor-grabbing rounded-[2rem] flex flex-col justify-between p-5 overflow-hidden z-[1]",
            selectedCard[tabSelected].avatar ? "opacity-100" : "opacity-50",
          )}
        >
          <AvatarTransition avatarUrl={avatarUrl} devUrl={devUrl} />
          <p className="text-sm md:text-medium">
            Hey! My name&apos;s {" "}
            <span className="font-oleo text-2xl"> Adriann</span>, a full-stack
            developer and software engineer.
          </p>
          <DockDemo />
        </div>
        <div
          key="themeSwitch"
          className={cn(
            "bg-white dark:bg-darkBg border-2 border-transparent dark:border-knight cursor-grab active:cursor-grabbing rounded-[2rem] flex justify-center items-center z-[1]",
            selectedCard[tabSelected].themeSwitch
              ? "opacity-100"
              : "opacity-50",
          )}
        >
          <ThemeSwitch />
        </div>
        <div
          key="cardStack"
          className={cn(
            "bg-white dark:bg-darkBg border-2 border-transparent dark:border-knight cursor-grab active:cursor-grabbing rounded-[2rem] flex justify-center items-center z-[2]",
            selectedCard[tabSelected].cardStack
              ? "opacity-100"
              : "opacity-50",
          )}
        >
          <CardStack photos={photos} />
        </div>
        <div
          key="mapComponent"
          className={cn(
            "bg-white dark:bg-darkBg cursor-grab active:cursor-grabbing rounded-[2rem] flex justify-center items-center z-[1] overflow-hidden",
            selectedCard[tabSelected].mapComponent
              ? "opacity-100"
              : "opacity-50",
          )}
        >
          <MapComponent />
        </div>
        <div
          key="iconCloud"
          className={cn(
            "bg-white dark:bg-darkBg border-2 border-transparent dark:border-knight cursor-grab active:cursor-grabbing rounded-[2rem] flex justify-center items-center relative overflow-hidden p-10 md:p-8 z-[1]",
            selectedCard[tabSelected].iconCloud
              ? "opacity-100"
              : "opacity-50",
          )}
        >
          <IconCloud iconSlugs={icons} />
        </div>
        <div
          key="miniModel"
          className={cn(
            "bg-white dark:bg-darkBg border-2 border-transparent dark:border-knight cursor-grab active:cursor-grabbing rounded-[2rem] flex justify-center items-center z-[1] overflow-hidden",
            selectedCard[tabSelected].miniModel
              ? "opacity-100"
              : "opacity-50",
          )}
        >
          {show3D ? (
            <MiniModel />
          ) : (
            <MiniPic onClick={handleMiniClick} showOverlay />
          )}
        </div>
      </Responsive>
    </div>
  );
}
