"use client";

import type { GemTone } from "@/lib/types";

interface Props {
  text: string;
  variant?: GemTone;
}

export function PullQuote({ text, variant = "saffron" }: Props) {
  return (
    <figure className={`ba-pull-quote is-${variant}`}>
      <blockquote>{text}</blockquote>
    </figure>
  );
}
