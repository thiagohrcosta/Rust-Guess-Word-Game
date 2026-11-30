import Clouds from "./Clouds";
import Ground from "./Ground";
import Landscape from "./Landscape";
import Moon from "./Moon";
import PetalStorm from "./PetalStorm";
import SideScenery from "./SideScenery";
import Sky from "./Sky";

/** Every decorative background layer of the home page, back to front. */
export default function Scenery() {
  return (
    <>
      <Sky />
      <Clouds layer="back" />
      <Moon />
      <Landscape />
      <Clouds layer="front" />
      <SideScenery />
      <Ground />
      <PetalStorm />
    </>
  );
}
