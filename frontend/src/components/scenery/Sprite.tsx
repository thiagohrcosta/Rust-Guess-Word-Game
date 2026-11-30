import Image from "next/image";
import type { CSSProperties } from "react";
import { SPRITES, type SpriteName } from "./sprites";

type Props = {
  name: SpriteName;
  /** Rendered width in px; height follows the sprite's aspect ratio. */
  width?: number;
  className?: string;
  style?: CSSProperties;
  /** Load immediately instead of lazily (above-the-fold art). */
  eager?: boolean;
};

/** Decorative pixel-art sprite from /public/sprites. */
export default function Sprite({ name, width, className, style, eager }: Props) {
  const [w, h] = SPRITES[name];
  return (
    <Image
      src={`/sprites/${name}.png`}
      alt=""
      aria-hidden
      draggable={false}
      unoptimized
      loading={eager ? "eager" : undefined}
      width={w}
      height={h}
      className={className}
      style={{ width: width ?? w, height: "auto", ...style }}
    />
  );
}
