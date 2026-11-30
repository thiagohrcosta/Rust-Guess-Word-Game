import type { ComponentPropsWithRef } from "react";
import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

type Props = ComponentPropsWithRef<"a"> & {
  variant: "play" | "ghost" | "outline";
  size?: "md" | "sm";
  block?: boolean;
  /** Pulsing glow to draw attention to the button. */
  beacon?: boolean;
};

/** Arcade-styled link button. */
export default function ButtonLink({ variant, size = "md", block, beacon, className, ...props }: Props) {
  return (
    <a
      className={cx(
        styles.button,
        styles[variant],
        size === "sm" && styles.small,
        block && styles.block,
        beacon && styles.beacon,
        className,
      )}
      {...props}
    />
  );
}
