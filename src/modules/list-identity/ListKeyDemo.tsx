import ModulesLayout from "../../ui/ModulesLayout";
import NoContentDisplayed from "../../ui/NoContentDisplayed";
import { content } from "../../data/content";
import { useState } from "react"

type ListItem = {
  id: number;
  item: string;
  price: number
}

const list: ListItem[] = [
  {id: 0, item: "Pen", price: 12.00},
  {id: 1, item: "Brush", price: 10.00},
  {id: 2, item: "Eraser", price: 5.00}
]

type CardListProps = {
  id: number;
  item: string;
  price: number;
  boundIndex?: number;
  onDiscard: () => void;
};

function CardList({ id, item, price, boundIndex, onDiscard }: CardListProps) {
  const [note, setNote] = useState("");
  
  return (
    <li className="kr_item">
      <div className="kr_item_top">
        <span className="kr_item_title">{item}</span>
        <div className="kr_item_meta">
          <span className="kr_item_id">#{id}</span>
          <button type="button" className="kr_discard_btn" onClick={onDiscard}>
            Discard
          </button>
        </div>
      </div>

      <p className="kr_item_price">Price: ${price.toFixed(2)}</p>

      <input
        type="text"
        className="kr_input"
        placeholder="Add your notes here..."
        aria-label={`Notes for ${item}`}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      {boundIndex !== undefined && (
        <span className="kr_bound_label">BOUND TO INDEX: {boundIndex}</span>
      )}
    </li>
  );
}

type ListRenderProps = {
  items: ListItem[];
  onDiscard: (index: number, id: number) => void;
};

function ListRenderId({ items, onDiscard }: ListRenderProps) {
  return (
    <ul className="kr_list">
      {items.map((entry, index) => (
        <CardList
          key={entry.id}
          id={entry.id}
          item={entry.item}
          price={entry.price}
          onDiscard={() => onDiscard(index, entry.id)}
        />
      ))}
    </ul>
  );
}

function ListRenderArrayIndex({ items, onDiscard }: ListRenderProps) {
  return (
    <ul className="kr_list">
      {items.map((entry, index) => (
        <CardList
          key={index}
          id={entry.id}
          item={entry.item}
          price={entry.price}
          boundIndex={index}
          onDiscard={() => onDiscard(index, entry.id)}
        />
      ))}
    </ul>
  );
}

export default function ListKeyDemo() {
  const [nextId, setNextId] = useState(104);
  const [indexList, setIndexList] = useState<ListItem[]>(list);
  const [idList, setIdList] = useState<ListItem[]>(list);

  const pageContent = content.find((item) => item.id === 1);

  function handlePrepend() {
    const newEntry: ListItem = {
      id: nextId,
      item: `New Item #${nextId}`,
      price: 8.0,
    };
    setNextId((prev) => prev + 1);
    setIndexList((prev) => [newEntry, ...prev]);
    setIdList((prev) => [newEntry, ...prev]);
  }

  return (
    <>
      {pageContent ? (
        <ModulesLayout content={pageContent} sectionLabel="Interactive comparison">
          <div className="kr_wrapper">
            <div className="kr_toolbar">
              <button type="button" className="kr_new_btn" onClick={handlePrepend}>
                + NEW ENTRY
              </button>
            </div>

            <div className="kr_grid">

              <section className="kr_column" aria-label="Positional index key">
                <div className="kr_column_head">
                  <span className="kr_column_title">POSITIONAL</span>
                  <span className="kr_badge kr_badge--index">INDEX KEY</span>
                </div>
                <p className="kr_column_desc">
                  Nodes are reused by index. When you prepend an item, the old state stays at index 0.
                </p>
                <ListRenderArrayIndex
                  items={indexList}
                  onDiscard={(index) =>
                    setIndexList((prev) => prev.filter((_, i) => i !== index))
                  }
                />
              </section>

              <section className="kr_column" aria-label="Identified ID key">
                <div className="kr_column_head">
                  <span className="kr_column_title">IDENTIFIED</span>
                  <span className="kr_badge kr_badge--id">ID KEY</span>
                </div>
                <p className="kr_column_desc">
                  Nodes are tracked by ID. React moves the DOM and its internal state to the correct position.
                </p>
                <ListRenderId
                  items={idList}
                  onDiscard={(_, id) =>
                    setIdList((prev) => prev.filter((entry) => entry.id !== id))
                  }
                />
              </section>

            </div>
          </div>
        </ModulesLayout>
      ) : (
        <NoContentDisplayed />
      )}
    </>
  );
}
