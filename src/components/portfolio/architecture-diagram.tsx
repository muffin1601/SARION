import { ArrowDown, ArrowRight } from "lucide-react";

import type { ArchitectureDiagram as Diagram, DiagramNode } from "@/content/portfolio/types";
import styles from "./architecture-diagram.module.css";

const TONE_LABEL: Record<NonNullable<DiagramNode["tone"]>, string> = {
  client: "Client",
  app: "Application",
  service: "Service",
  data: "Data",
  security: "Security",
  external: "External",
};

function Node({ node }: { node: DiagramNode }) {
  return (
    <div className={styles.node} data-tone={node.tone ?? "service"}>
      <span className={styles.nodeLabel}>{node.label}</span>
      {node.detail && <span className={styles.nodeDetail}>{node.detail}</span>}
    </div>
  );
}

/**
 * Data-driven architecture diagram. Two shapes:
 *  - `layers`: a top-down stack of tiers (clients → app → services → data → external)
 *  - `pipeline`: one or more left-to-right tracks of processing steps
 * Both are plain HTML/CSS, so they reflow to a vertical layout on small
 * screens and remain readable by screen readers as ordered lists.
 */
export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const tones = new Set<string>();
  if (diagram.kind === "layers")
    diagram.layers.forEach((l) => l.nodes.forEach((n) => tones.add(n.tone ?? "service")));
  else {
    diagram.tracks.forEach((t) => t.steps.forEach((n) => tones.add(n.tone ?? "service")));
    diagram.shared?.nodes.forEach((n) => tones.add(n.tone ?? "service"));
  }

  return (
    <figure className={styles.figure} aria-label={diagram.title}>
      <div className={styles.canvas}>
        {diagram.kind === "layers" ? (
          <ol className={styles.layers}>
            {diagram.layers.map((layer, i) => (
              <li key={layer.label} className={styles.layer}>
                <span className={styles.layerLabel}>{layer.label}</span>
                <div className={styles.layerNodes}>
                  {layer.nodes.map((n) => (
                    <Node key={n.label} node={n} />
                  ))}
                </div>
                {i < diagram.layers.length - 1 && (
                  <span className={styles.layerArrow} aria-hidden>
                    <ArrowDown size={14} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <div className={styles.pipeline}>
            {diagram.tracks.map((track) => (
              <div key={track.label} className={styles.track}>
                <span className={styles.layerLabel}>{track.label}</span>
                <ol className={styles.steps}>
                  {track.steps.map((step, i) => (
                    <li key={step.label} className={styles.step}>
                      <Node node={step} />
                      {i < track.steps.length - 1 && (
                        <span className={styles.stepArrow} aria-hidden>
                          <ArrowRight size={14} />
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            {diagram.shared && (
              <div className={`${styles.track} ${styles.shared}`}>
                <span className={styles.layerLabel}>{diagram.shared.label}</span>
                <div className={styles.layerNodes}>
                  {diagram.shared.nodes.map((n) => (
                    <Node key={n.label} node={n} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <ul className={styles.legend} aria-label="Legend">
          {Object.entries(TONE_LABEL)
            .filter(([tone]) => tones.has(tone))
            .map(([tone, label]) => (
              <li key={tone} data-tone={tone}>
                {label}
              </li>
            ))}
        </ul>
      </div>

      {diagram.flows.length > 0 && (
        <div className={styles.flows}>
          {diagram.flows.map((flow) => (
            <div key={flow.title} className={styles.flow}>
              <h4 className={styles.flowTitle}>{flow.title}</h4>
              <ol className={styles.flowSteps}>
                {flow.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
      <figcaption className={styles.caption}>{diagram.caption}</figcaption>
    </figure>
  );
}
