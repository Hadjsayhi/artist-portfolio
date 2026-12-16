"use client";

import Image from "next/image";
import { portfolioImage } from "@/components/portfolio-image";
import { useId, useRef, useState } from "react";
import { labels, type Locale } from "@/data/locale";

type Slide = { image: string; title: string };

export default function ArtworkViewer({
  slides, initialIndex, locale,
}: { slides: Slide[]; initialIndex: number; locale: Locale }) {
  const t = labels[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [index, setIndex] = useState(initialIndex);
  const [open, setOpen] = useState(false);
  const slide = slides[index];
  const original = slides[initialIndex];
  const move = (offset: number) => setIndex((current) => Math.min(slides.length - 1, Math.max(0, current + offset)));

  return (
    <>
      <button ref={trigger} className="single-artwork-image viewer-trigger" type="button" aria-label={t.expandArtwork}
        onClick={() => { setIndex(initialIndex); setOpen(true); dialog.current?.showModal(); }}>
        <Image src={portfolioImage(original.image)} alt={original.title} fill priority sizes="100vw" />
        <span className="viewer-expand" aria-hidden="true">{t.expandArtwork}</span>
      </button>
      <dialog ref={dialog} className="viewer-dialog" aria-labelledby={titleId}
        onClose={() => { setOpen(false); trigger.current?.focus(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="viewer-panel">
          <div className="viewer-toolbar">
            <h2 id={titleId} aria-live="polite">{slide.title}</h2>
            <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
          </div>
          <div className="viewer-picture">
            {open && <Image src={portfolioImage(slide.image)} alt={slide.title} fill sizes="100vw" />}
          </div>
          <div className="viewer-controls">
            <button type="button" aria-label={t.previousArtwork} disabled={index === 0} onClick={() => move(-1)}>←</button>
            <span>{index + 1} / {slides.length}</span>
            <button type="button" aria-label={t.nextArtwork} disabled={index === slides.length - 1} onClick={() => move(1)}>→</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
