import type { CSSProperties } from "react";
import ArcadeDemo from "@/components/home/arcade/ArcadeDemo";
import CrabMascot from "@/components/home/demo/CrabMascot";
import { DemoProvider } from "@/components/home/demo/DemoProvider";
import FeatureCards from "@/components/home/FeatureCards";
import FeatureList from "@/components/home/FeatureList";
import Hero from "@/components/home/Hero";
import SiteHeader from "@/components/layout/SiteHeader";
import Scenery from "@/components/scenery/Scenery";
import { STAGE } from "@/lib/stage";
import styles from "./page.module.css";

const stageStyle = { "--floor-h": `${STAGE.floorHeight}px` } as CSSProperties;

export default function Home() {
  return (
    <main className={styles.stage} style={stageStyle} data-stage>
      <Scenery />
      <DemoProvider>
        <div className={styles.content}>
          <SiteHeader />
          <Hero />
          <div id="game" className={styles.panels}>
            <FeatureCards />
            <ArcadeDemo className={styles.arcade} />
            <FeatureList />
          </div>
        </div>
        <CrabMascot />
      </DemoProvider>
    </main>
  );
}
