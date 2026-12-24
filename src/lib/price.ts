/** Indian digit grouping, written out because some Android engines lack the en-IN locale. */
export function formatInr(amount: number): string {
  const digits = String(Math.round(amount));
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `₹${head ? `${head},` : ''}${digits.slice(-3)}`;
}
