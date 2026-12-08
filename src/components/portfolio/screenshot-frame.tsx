import Image from "next/image";
import { ImageIcon } from "lucide-react";

import type { ScreenshotAspect } from "@/content/portfolio/types";
import styles from "./ui.module.css";

/** Minimal, serializable screenshot shape (see ResolvedScreenshot). */
export interface FrameShot {
  title: string;
  alt: string;
  module: string;
  aspect: ScreenshotAspect;
  src: string | null;
  darkSrc: string | null;
}

export function aspectRatio(aspect: ScreenshotAspect) {
  return aspect.replace(":", " / ");
}

const isPortrait = (aspect: ScreenshotAspect) => aspect === "9:16";

/**
 * Screenshot in a light browser-chrome frame. When the file is not available
 * yet it renders a neutral, correctly-sized placeholder naming the intended
 * module — never a broken image. The box reserves its aspect ratio, so the
 * swap causes no layout shift.
 */
export function ScreenshotFrame({
  shot,
  sizes = "(max-width: 900px) 100vw, 900px",
  priority,
  chrome = true,
  compact,
  aspectOverride,
  label,
}: {
  shot: FrameShot;
  sizes?: string;
  priority?: boolean;
  chrome?: boolean;
  /** Smaller placeholder text, for thumbnails. */
  compact?: boolean;
  /** Force a frame ratio (e.g. uniform card thumbnails); image is contained/cropped. */
  aspectOverride?: ScreenshotAspect;
  label?: string;
}) {
  const ratio = aspectOverride ?? shot.aspect;
  const contain = isPortrait(shot.aspect) && ratio !== shot.aspect;
  const imgClass = `${styles.img} ${contain ? styles.imgContain : ""}`;

  return (
    <div
      className={`${styles.frame} ${compact ? styles.compact : ""} ${shot.darkSrc ? styles.hasDark : ""}`}
    >
      {chrome && (
        <div className={styles.frameChrome} aria-hidden>
          <span className={styles.frameDot} />
          <span className={styles.frameDot} />
          <span className={styles.frameDot} />
          <span className={styles.frameLabel}>{label ?? shot.module}</span>
        </div>
      )}
      <div className={styles.media} style={{ aspectRatio: aspectRatio(ratio) }}>
        {shot.src ? (
          <>
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes={sizes}
              priority={priority}
              className={`${imgClass} ${styles.imgLight}`}
            />
            {shot.darkSrc && (
              <Image
                src={shot.darkSrc}
                alt=""
                aria-hidden
                fill
                sizes={sizes}
                priority={priority}
                className={`${imgClass} ${styles.imgDark}`}
              />
            )}
          </>
        ) : (
          <div
            className={styles.placeholder}
            role="img"
            aria-label={`${shot.title} — screenshot to be added`}
          >
            <div className={styles.placeholderInner}>
              <ImageIcon size={compact ? 16 : 20} className={styles.placeholderIcon} aria-hidden />
              <span className={styles.placeholderModule}>{shot.module}</span>
              <span className={styles.placeholderTitle}>{shot.title}</span>
              <span className={styles.placeholderNote}>Screenshot in preparation</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
