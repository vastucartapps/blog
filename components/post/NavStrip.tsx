import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import type {
  PillarStripLink,
  CrossCategoryBridge,
} from "@/lib/internal-links";

interface Props {
  pillars: PillarStripLink[];
  bridges: CrossCategoryBridge[];
}

const pillarIcon: Record<PillarStripLink["kind"], IconName> = {
  category: "kundali",
  subcategory: "book",
  pillar: "star",
  author: "user",
};

/**
 * Automatic enterprise nav-strip rendered on ALL 221 articles.
 * Single Source of Truth: strictly `vc-tokens.css` (`--vc-*`) Heritage Noir tokens.
 */
export function NavStrip({ pillars, bridges }: Props) {
  if (pillars.length === 0 && bridges.length === 0) return null;
  return (
    <section
      className="ba-paper-card ba-nav-strip"
      aria-label="Pillar and cross-category navigation"
    >
      <div className="ba-sec-eyebrow">
        <span>Continue Exploring</span>
      </div>

      {pillars.length > 0 ? (
        <div className="ba-nav-strip-grid">
          {pillars.map((p) => (
            <Link key={`pillar-${p.kind}`} href={p.href} className="ba-tool-card">
              <span className="ba-tool-ico" aria-hidden="true">
                <Icon name={pillarIcon[p.kind]} size={18} />
              </span>
              <span className="ba-tool-body">
                <strong>{p.label}</strong>
                {p.sub ? <span>{p.sub}</span> : null}
              </span>
              <span className="ba-tool-arr" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      ) : null}

      {bridges.length > 0 ? (
        <div className="ba-bridge-wrap">
          <div className="ba-sec-eyebrow" style={{ marginTop: 18 }}>
            <span>Cross-Tradition Bridges</span>
          </div>
          <div className="ba-bridge-list">
            {bridges.map((b, i) => (
              <Link
                key={`bridge-${i}-${b.href}`}
                href={b.href}
                className="ba-bridge-pill"
              >
                <span className="ba-bridge-dot" aria-hidden="true" />
                <strong>{b.label}</strong>
                <span className="ba-bridge-sub">· {b.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
