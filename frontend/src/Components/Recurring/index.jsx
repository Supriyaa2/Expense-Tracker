import React, { useEffect, useState } from "react";
import { useGlobalContext } from "../../context/globalContext";
import RecurringForm from "./RecurringForm";
import RecurringList from "./RecurringList";
import Search from "../Search/Search";

function Recurring() {
  const { addRecurring, getRecurring, deleteRecurring, recurring, error } =
    useGlobalContext();

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (getRecurring) getRecurring();
  }, [getRecurring]);

  const filteredRecurring = recurring.filter(
    (it) =>
      it.title?.toLowerCase().includes(search.toLowerCase()) ||
      it.category?.toLowerCase().includes(search.toLowerCase()) ||
      it.type?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 30 }}>
      <h1>Recurring Transactions</h1>

      <Search
        value={search}
        onChange={setSearch}
        placeholder="Search recurring (title, category, type)..."
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 25 }}>
        <div>
          <RecurringForm addRecurring={addRecurring} error={error} />
        </div>

        <div>
          <RecurringList
            recurring={filteredRecurring}
            deleteRecurring={deleteRecurring}
          />
        </div>
      </div>
    </div>
  );
}

export default Recurring;
