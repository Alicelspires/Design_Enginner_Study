import ModulesLayout from "../../ui/ModulesLayout";
import NoContentDisplayed from "../../ui/NoContentDisplayed";
import { content } from "../../data/content";

import { MemoExampleBlock } from "../../components/performance/Memoization";
import { CallbackExampleBlock } from "../../components/performance/Callback";
import { LazyLoadExampleBlock } from "../../components/performance/LazyLoad";

type PerformanceProps = {
  onNavigateTab?: (tabId: string) => void;
};

type linkType = {
    name: string;
    description: string;
    url: string;
}

const links: linkType[] = [
  {
    name: "Lighthouse on Devtools",
    description: "Audits page load, main-thread blocking, and Core Web Vitals inside Chrome DevTools.",
    url: "https://developer.chrome.com/docs/lighthouse/overview",
  },
  {
    name: "WebPageTest",
    description: "Measures real-world waterfall requests, TTFB, and visual loading filmstrips.",
    url: "https://www.webpagetest.org/",
  },
  {
    name: "React Developer Devtools",
    description: "Profiles component render commits and highlights unnecessary re-renders.",
    url: "https://react.dev/learn/react-developer-tools",
  },
];

// Comparison
function HookComparisonBlock() {
  return (
    <section className="perf_block attention_block">
      <div className="perf_block_top">
        <span className="perf_block_title">useMemo vs useCallback</span>
        <span className="perf_meta">Reference Stability</span>
      </div>

      <p className="perf_block_desc">
        <strong>useMemo</strong> caches a <em>value</em> (like an object or calculation).{" "}
        <strong>useCallback</strong> caches a <em>function</em>. Both rebuild only when a value in
        their dependency list (<code>deps</code>) changes.
      </p>

      <p className="perf_block_desc">
        <strong>When to combine them:</strong> Use <strong><code>useMemo</code></strong> for an object passed as a
        prop, and <strong><code>React.memo</code></strong> on the child only when skipping its re-render component actually
        matters. For functions, prefer {" "} <strong><code>useCallback</code></strong> (with primitive deps like <code>[quantity]</code>) to keep a
        handler reference stable across unrelated updates (like theme toggles)
      </p>

      <pre className="perf_code">
        <code>{`// Conceptual equivalence understanding

const submitWithCallback = useCallback(
  (channel: "button") => {
    recordAudit({ channel, itemName, quantity });
  },
  [itemName, quantity]
);

const submitWithMemo = useMemo(
  () => (channel: "button") => {
    recordAudit({ channel, itemName, quantity });
  },
  [itemName, quantity]
);`}</code>
      </pre>
    </section>
  );
}



export default function Performance({ onNavigateTab }: PerformanceProps) {
  const pageContent = content.find((item) => item.id === 2);

  return (
    <>
      {pageContent ? (
        <ModulesLayout content={pageContent} sectionLabel="React & Runtime Performance">
          <div className="perf_stack">
            <MemoExampleBlock />
            <CallbackExampleBlock />
            <HookComparisonBlock />
            <LazyLoadExampleBlock />

            <section className="perf_block">
              <div className="perf_block_top">
                <span className="perf_block_title">Performance Testing Tools</span>
                <span className="perf_meta">Diagnostics & Telemetry</span>
              </div>

              <ul className="perf_tools_list">
                {links.map((tool) => (
                  <li key={tool.name} className="perf_tool_item perf_widget">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noreferrer"
                      className="perf_tool_link"
                    >
                      {tool.name} ↗
                    </a>
                    <span className="perf_meta">{tool.description}</span>
                  </li>
                ))}
              </ul>
            </section>


            <aside className="perf_block perf_motion_bridge">
              <div className="perf_block_top">
                <span className="perf_block_title">Perceived Performance: Skeleton Screens</span>
                <span className="perf_meta">Connected to Motion</span>
              </div>

              <p className="perf_block_desc">
                While <code>Suspense</code> or async requests resolve, <strong>Skeleton screens</strong>{" "}
                preserve layout geometry and reduce perceived waiting time without abrupt shifts.
              </p>

              <div className="perf_skeleton_preview" aria-hidden="true">
                <span className="perf_skeleton_bar perf_skeleton_bar--sm" />
                <span className="perf_skeleton_bar" />
              </div>

              <div>
                {onNavigateTab ? (
                  <button
                    type="button"
                    className="perf_btn"
                    onClick={() => onNavigateTab("motion")}
                  >
                    Explore Skeletons in Motion tab →
                  </button>
                ) : (
                  <span className="perf_meta">See more about animations on <strong>Motion & Physics</strong></span>
                )}
              </div>
            </aside>
          </div>
        </ModulesLayout>
      ) : (
        <NoContentDisplayed />
      )}
    </>
  );
}