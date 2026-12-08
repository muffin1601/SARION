"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { aspectRatio, ScreenshotFrame, type FrameShot } from "./screenshot-frame";
import styles from "./screenshot-gallery.module.css";

export interface GalleryShot extends FrameShot {
  id: string;
  description: string;
}

export interface GalleryVideo {
  src: string;
  poster?: string;
  title: string;
}

/**
 * Screenshot gallery: a large featured image followed by module captures.
 * Available screenshots open in a native <dialog> lightbox (focus trapping,
 * Esc to close) with ←/→ keyboard navigation. Missing screenshots render as
 * neutral placeholders and are not interactive.
 */
export function ScreenshotGallery({
  shots,
  video,
}: {
  shots: GalleryShot[];
  video?: GalleryVideo | null;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const viewable = shots.filter((s) => s.src);
  const [index, setIndex] = useState(0);

  const open = (shot: GalleryShot, trigger: HTMLElement) => {
    const i = viewable.findIndex((s) => s.id === shot.id);
    if (i < 0) return;
    triggerRef.current = trigger;
    setIndex(i);
    dialogRef.current?.showModal();
  };

  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + viewable.length) % viewable.length),
    [viewable.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
    };
    const onClose = () => triggerRef.current?.focus();
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = viewable[index];
  const [featured, ...rest] = shots;

  const tile = (shot: GalleryShot, isFeatured: boolean) => {
    const frame = (
      <ScreenshotFrame
        shot={shot}
        chrome={isFeatured}
        compact={!isFeatured}
        sizes={
          isFeatured
            ? "(max-width: 900px) 100vw, 1040px"
            : "(max-width: 640px) 100vw, (max-width: 900px) 50vw, 340px"
        }
      />
    );
    return (
      <figure key={shot.id} className={isFeatured ? styles.featured : styles.tile}>
        {shot.src ? (
          <button
            type="button"
            className={styles.trigger}
            onClick={(e) => open(shot, e.currentTarget)}
            aria-label={`Enlarge screenshot: ${shot.title}`}
          >
            {frame}
            <span className={styles.zoom} aria-hidden>
              <Maximize2 size={14} />
            </span>
          </button>
        ) : (
          frame
        )}
        <figcaption className={styles.caption}>
          <span className={styles.captionTitle}>{shot.title}</span>
          <span className={styles.captionText}>{shot.description}</span>
        </figcaption>
      </figure>
    );
  };

  return (
    <div className={styles.gallery}>
      {video && (
        <figure className={styles.featured}>
          <video
            className={styles.video}
            controls
            preload="none"
            poster={video.poster}
            aria-label={video.title}
          >
            <source src={video.src} />
          </video>
          <figcaption className={styles.caption}>
            <span className={styles.captionTitle}>{video.title}</span>
          </figcaption>
        </figure>
      )}
      {featured && tile(featured, true)}
      {rest.length > 0 && <div className={styles.grid}>{rest.map((s) => tile(s, false))}</div>}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={current ? `Screenshot: ${current.title}` : "Screenshot viewer"}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        {current && current.src && (
          <div className={styles.viewer}>
            <div className={styles.viewerBar}>
              <span className={styles.counter} aria-live="polite">
                {index + 1} / {viewable.length} · {current.module}
              </span>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={close}
                aria-label="Close viewer"
              >
                <X size={18} />
              </button>
            </div>
            <div className={styles.viewerStage}>
              <div
                className={styles.viewerImage}
                style={{ aspectRatio: aspectRatio(current.aspect) }}
              >
                <Image
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="95vw"
                  className={styles.viewerImg}
                />
              </div>
            </div>
            <div className={styles.viewerFoot}>
              <div>
                <p className={styles.captionTitle}>{current.title}</p>
                <p className={styles.captionText}>{current.description}</p>
              </div>
              {viewable.length > 1 && (
                <div className={styles.viewerNav}>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={() => step(-1)}
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={() => step(1)}
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
