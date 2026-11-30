import type { ComponentPropsWithRef } from "react";
import { cx } from "@/lib/cx";
import styles from "./Panel.module.css";

/** Framed arcade panel used by the home page sections. */
export default function Panel({ className, ...props }: ComponentPropsWithRef<"section">) {
  return <section className={cx(styles.panel, className)} {...props} />;
}
