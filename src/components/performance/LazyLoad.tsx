import { lazy, Suspense, useState } from "react";

type OverviewMetric = {
  label: string;
  value: string;
  delta: string;
};

const overviewMetrics: OverviewMetric[] = [
  { label: "Orders today", value: "48", delta: "+12%" },
  { label: "Avg. ticket", value: "$120", delta: "+4%" },
  { label: "Pending actions", value: "3", delta: "On track" },
];

const LazyAnalyticsChart = lazy(async () => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return {
    default: function AnalyticsChart() {
      return (
        <div className="perf_widget">
          <span className="perf_tag">Chunk Loaded</span>
          <p className="perf_widget_text">
            Analytics chart module loaded only after user interaction.
          </p>
          <img
            src="./img/chart_lightweight.png"
            alt="Analytics chart preview"
            className="img_chart"
          />
        </div>
      );
    },
  };
});

export function LazyLoadExampleBlock() {
  const [view, setView] = useState<"overview" | "analytics">("overview");

  return (
    <article className="perf_block">
      <div className="perf_block_top">
        <span className="perf_block_title">3. Code Splitting (lazy + Suspense)</span>
        <span className="perf_meta">Defers heavy modules until requested</span>
      </div>

      <p className="perf_block_desc">
        <strong>Common site case: </strong> a dashboard loads the lightweight overview first and fetches heavy chart
        bundles only when the user opens the Analytics tab.
      </p>

      <div className="perf_widget perf_example">
        <div className="perf_row">
          <button
            type="button"
            className={`perf_action_btn ${view === "overview" ? "perf_btn--active" : ""}`}
            onClick={() => setView("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            className={`perf_action_btn ${view === "analytics" ? "perf_btn--active" : ""}`}
            onClick={() => setView("analytics")}
          >
            View Analytics
          </button>
        </div>

        {view === "overview" ? (
          <div className="perf_block">
            <p className="perf_widget_text">
              Lightweight summary active — no chart bundle or image loaded yet.
            </p>
            <div className="perf_metrics_grid">
              {overviewMetrics.map((metric) => (
                <div key={metric.label} className="perf_metric_card">
                  <span className="perf_tag">{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <span className="perf_meta perf_metric_delta">{metric.delta}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Suspense fallback={<div className="perf_widget perf_widget_text">Loading analytics chunk...</div>}>
            <LazyAnalyticsChart />
          </Suspense>
        )}
      </div>

      <pre className="perf_code">
        <code>{`const Chart = lazy(() => import("./Chart"));

const Dashboard = () => {
  const [view, setView] = useState("overview");

  return (
    <div>
      <button onClick={() => setView("analytics")}>View Analytics</button>
      <Suspense fallback={<div>Loading...</div>}>
        {view === "analytics" && <Chart />}
      </Suspense>
    </div>
  );
};`}</code>
      </pre>
    </article>
  );
}
