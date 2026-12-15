import { useEffect, useState } from "react";
import ModulesLayout from "../../ui/ModulesLayout";
import NoContentDisplayed from "../../ui/NoContentDisplayed";
import { content } from "../../data/content";

type ProductItem = {
  item: string;
  product: string;
};

type CardProductFilterProps = {
  isSyncing: boolean;
  variant: "bad" | "good";
  title: string;
  badge: string;
  description: string;
  query: string;
  handleQueryChange: (nextQuery: string) => void;
  filteredItems: ProductItem[];
  renderCount: number;
};

const ITEMS: ProductItem[] = [
  { item: "One", product: "Pen" },
  { item: "Two", product: "Eraser" },
  { item: "Three", product: "Paper" },
];

function ProductList({ items }: { items: ProductItem[] }) {
  if (items.length === 0) {
    return <p className="ds_empty">No items match this filter.</p>;
  }

  return (
    <ul className="ds_list">
      {items.map((entry) => (
        <li key={entry.item} className="ds_list_item">
          <span className="ds_item_code">{entry.item}</span>
          <strong className="ds_item_name">{entry.product}</strong>
        </li>
      ))}
    </ul>
  );
}

function CardProductFilter({
  isSyncing,
  variant,
  title,
  badge,
  description,
  query,
  handleQueryChange,
  filteredItems,
  renderCount,
}: CardProductFilterProps) {
  const badgeClass =
    variant === "good" ? "ds_badge ds_badge--good" : "ds_badge ds_badge--bad";

  return (
    <div className={`ds_block ${isSyncing ? "ds_block--syncing" : ""}`}>
      <div className="ds_block_top">
        <div className="ds_block_heading">
          <span className="ds_block_title">{title}</span>
          <span className={badgeClass}>{badge}</span>
          <span className="ds_commits">Renders: {renderCount}</span>
        </div>
        <span className="ds_commits">
          {isSyncing ? "Syncing..." : `${filteredItems.length} items`}
        </span>
      </div>

      <p className="ds_block_desc">{description}</p>

      <input
        type="search"
        className="ds_input"
        placeholder="Filter by product..."
        aria-label={`Filter by product (${title})`}
        value={query}
        onChange={(e) => handleQueryChange(e.target.value)}
      />

      <ProductList items={filteredItems} />
    </div>
  );
}

function ProductFilterBad({ items }: { items: ProductItem[] }) {
  const [query, setQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState<ProductItem[]>(items);
  const [isSyncing, setIsSyncing] = useState(false);
  const [renderCount, setRenderCount] = useState(1);

  useEffect(() => {
    const normalized = query.toLowerCase().trim();
    let cancelled = false;

    const filterAsync = async () => {
      const results = items.filter(
        (entry) =>
          entry.product.toLowerCase().includes(normalized) ||
          entry.item.toLowerCase().includes(normalized)
      );

      if (!cancelled) {
        setFilteredItems(results);
        setIsSyncing(false);
        setRenderCount((prev) => prev + 1);
      }
    };

    void filterAsync();

    return () => {
      cancelled = true;
    };
  }, [query, items]);

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    setIsSyncing(true);
    setRenderCount((prev) => prev + 1);
  }

  return (
    <CardProductFilter
      isSyncing={isSyncing}
      variant="bad"
      title="Effect Sync"
      badge="useState + useEffect"
      description="Updates query first, then syncs filtered results via effect—causing an extra render cycle even without an artificial delay."
      query={query}
      handleQueryChange={handleQueryChange}
      filteredItems={filteredItems}
      renderCount={renderCount}
    />
  );
}

function ProductFilterGood({ items }: { items: ProductItem[] }) {
  const [query, setQuery] = useState("");
  const [renderCount, setRenderCount] = useState(1);

  const normalized = query.toLowerCase().trim();
  const filteredItems = items.filter(
    (entry) =>
      entry.product.toLowerCase().includes(normalized) ||
      entry.item.toLowerCase().includes(normalized)
  );

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    setRenderCount((prev) => prev + 1);
  }

  return (
    <CardProductFilter
      isSyncing={false}
      variant="good"
      title="Derived in Render"
      badge="Pure Derivation"
      description="Computes filtered items directly during render—fewer extra state cycles and immediate, flash-free updates."
      query={query}
      handleQueryChange={handleQueryChange}
      filteredItems={filteredItems}
      renderCount={renderCount}
    />
  );
}

export default function DerivedStateDemo() {
  const pageContent = content.find((item) => item.id === 0);

  return (
    <>
      {pageContent ? (
        <ModulesLayout content={pageContent} sectionLabel="Interactive comparison">
          <div className="ds_toolbar">
            <h2 className="ds_section_title">Comparison Lab</h2>
          </div>

          <div className="ds_stack">
            <ProductFilterBad items={ITEMS} />
            <ProductFilterGood items={ITEMS} />
          </div>
        </ModulesLayout>
      ) : (
        <NoContentDisplayed />
      )}
    </>
  );
}