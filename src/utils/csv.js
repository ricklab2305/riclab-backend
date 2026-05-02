export const toCsv = (rows) => {
  const normalizedRows = rows.map((row) => {
    if (typeof row.toObject === "function") return row.toObject();
    return row;
  });
  const headers = Array.from(
    normalizedRows.reduce((set, row) => {
      Object.keys(row || {}).forEach((key) => set.add(key));
      return set;
    }, new Set())
  );

  const escape = (value) => {
    const text = typeof value === "object" && value !== null ? JSON.stringify(value) : String(value ?? "");
    return `"${text.replace(/"/g, '""')}"`;
  };

  return [headers.join(","), ...normalizedRows.map((row) => headers.map((key) => escape(row?.[key])).join(","))].join("\n");
};
