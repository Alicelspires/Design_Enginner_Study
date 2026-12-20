import { memo, useMemo, useState } from "react";

type SummaryCardProps = {
  summary: { subtotal: string; shipping: string };
};

const OrderSummaryMemo = memo(function OrderSummaryMemo({ summary }: SummaryCardProps) {
  return (
    <div className="perf_widget perf_child_box">
      <span className="perf_tag">Order Summary (React.memo)</span>
      <p className="perf_widget_text">
        Subtotal: <strong>{summary.subtotal}</strong> • Shipping: <strong>{summary.shipping}</strong>
      </p>
    </div>
  );
});

export function MemoExampleBlock() {
  const [note, setNote] = useState("");
  const summary = useMemo(() => ({ subtotal: "$120.00", shipping: "Free" }), []);

  return (
    <article className="perf_block">
      <div className="perf_block_top">
        <span className="perf_block_title">1. Memoization (React.memo + useMemo)</span>
        <span className="perf_meta">Prevents child re-renders when unrelated state updates</span>
      </div>

      <p className="perf_block_desc">
        <strong>Common site case: </strong> typing a delivery note updates parent state, while the memoized order
        summary keeps its prop reference and skips re-rendering.
      </p>

       <p className="perf_block_desc">
        <strong>Why useMemo &amp; memo() here:</strong> <code>useMemo</code> keeps the{" "}
        <code>summary</code> object reference identical across <code>note</code> updates (avoiding a
        new literal object every render), and <code>memo()</code> lets{" "}
        <code>OrderSummaryMemo</code> function skip re-rendering while that prop reference stays unchanged.
        <br/>
        <br/>
        <strong>useMemo: </strong> Used for values (arrays, objects, results, etc) returned from functions into a component
        <br/>
        <strong>memo(): </strong> Used for a whole component
      </p>

      <div className="perf_widget">
        <input
          type="text"
          className="perf_input"
          placeholder="Type a delivery note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <OrderSummaryMemo summary={summary} />
      </div>

      <pre className="perf_code">
<code>{`// 1. Child skips re-render when its props keep the same reference
const OrderSummaryMemo = memo(OrderSummary({summary}){
  return (
    <p>Subtotal: {summary.subtotal}</p>
  )
});

const Checkout = () => {
  const [note, setNote] = useState("");

  // 2. Parent keeps the same object reference across "note" re-renders
  // (without useMemo, { ... } would be recreated on every render and break React.memo)
  const summary = useMemo(() => ({ subtotal: "$120.00", shipping: "Free" }), []);

  return (
    <>
      <input value={note} onChange={(e) => setNote(e.target.value)} />
      <OrderSummaryMemo summary={summary} />
    </>
  );
};`}</code>
      </pre>
    </article>
  );
}