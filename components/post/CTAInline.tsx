"use client";

import Image from "next/image";
import Link from "next/link";
import type { CTAInlineData } from "@/lib/types";

interface Props {
  data: CTAInlineData;
}

export function CTAInline({ data }: Props) {
  const isExt = /^https?:\/\//.test(data.button_url);
  return (
    <section className="ba-cta-inline" aria-label={data.title}>
      <div className="ba-cta-inline-seal">
        <Image
          src="/heritage/vastucart-logo-heritage.svg"
          alt="VastuCart"
          width={42}
          height={42}
        />
      </div>
      <div className="ba-cta-inline-body">
        <h3>{data.title}</h3>
        {data.subtitle ? <p>{data.subtitle}</p> : null}
      </div>
      {isExt ? (
        <a
          href={data.button_url}
          className="ba-cta-inline-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          {data.button_label} →
        </a>
      ) : (
        <Link href={data.button_url} className="ba-cta-inline-btn">
          {data.button_label} →
        </Link>
      )}
    </section>
  );
}
