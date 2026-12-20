import { useCallback, useState } from "react";

type CheckoutAuditEntry = {
  id: number;
  message: string;
};

type CheckoutActionProps = {
  quantity: number;
  onCheckout: (channel: "button") => void;
};

function CheckoutActionRaw({ quantity, onCheckout }: CheckoutActionProps) {
  return (
    <div className="perf_child_card">
      <span className="perf_meta renders">Qty: {quantity}</span>
      <p className="perf_widget_text">
        Re-renders when parent updates, so useCallback only stabilizes the function reference passed to the child.
      </p>
      <button
        type="button"
        className="perf_action_btn"
        onClick={() => onCheckout("button")}
      >
        Submit Order ({quantity})
      </button>
    </div>
  );
}

export function CallbackExampleBlock() {
  const [theme, setTheme] = useState<"Light" | "Dark">("Light");
  const [quantity, setQuantity] = useState(1);
  const [auditLog, setAuditLog] = useState<CheckoutAuditEntry[]>([]);

  const logCheckoutEvent = useCallback(() => {
      setAuditLog((prev) => [
        {
          id: prev.length + 1,
          message: `Order submitted`,
        },
        ...prev.slice(0, 8),
      ]);
    },
    [quantity]
  );

  return (
    <article className="perf_block">
      <div className="perf_block_top">
        <span className="perf_block_title">2. Stable Functions (useCallback only)</span>
        <span className="perf_meta renders">Events: {auditLog.length}</span>
      </div>

      <p className="perf_block_desc">
        <strong>Common site case: </strong>Toggling <code>theme</code> does not recreate the{" "}
        <strong><code>logCheckoutEvent</code></strong> function, while changing <strong><code>quantity</code></strong> updates the callback
        closure with the new count.
        <br/>
        <br/>
        <strong>usCallback: </strong> Used for values (arrays, objects, results, etc) returned from functions into a component
        <br/>
      </p>

      <div className={`perf_widget bg-theme ${theme === "Light" ? "bg-light" : "bg-dark"}`}>
        <div className="perf_toolbar_row">
          <span className="perf_meta">
            Page theme: <strong>{theme}</strong>
          </span>
          <div className="perf_row">
            <button
              type="button"
              className="perf_action_btn"
              onClick={() => setQuantity((prev) => prev + 1)}
            >
              +1 Qty
            </button>
            <button
              type="button"
              className="perf_action_btn"
              onClick={() => setTheme((prev) => (prev === "Light" ? "Dark" : "Light"))}
            >
              Switch to {theme === "Light" ? "Dark" : "Light"}
            </button>
          </div>
        </div>

        <CheckoutActionRaw quantity={quantity} onCheckout={logCheckoutEvent} />

        <ul className="perf_tools_list">
          {auditLog.map((entry) => (
            <li key={entry.id} className="perf_tool_item perf_widget">
              <span className="perf_meta">{entry.message}</span>
            </li>
          ))}
        </ul>
      </div>

      <pre className="perf_code">
        <code>{`const logCheckoutEvent = useCallback(
  (channel: "button" | "keyboard") => {
    recordAudit({ channel, quantity });
  },
  [quantity] // theme changes do not recreate this callback, just if quantity updates
);

<CheckoutActionRaw onCheckout={logCheckoutEvent} />

`}</code>
      </pre>
    </article>
  );
}
