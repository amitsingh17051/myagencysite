export const rates = { mono: 10, colour: 15 };
export function price(colour: boolean, pages: number, copies: number) {
  return (colour ? rates.colour : rates.mono) * pages * copies;
}

export function selection(value: string, total: number) {
  const selected = new Set<number>();
  for (const part of (value.trim().replace(/\u2013/g,"-") || "1-" + total).split(",")) {
    const match = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part.trim());
    if (!match) return [];
    const start = Number(match[1]), end = Number(match[2] ?? start);
    if (start < 1 || end < start || end > total || end-start >= 20) return [];
    for (let i=start; i<=end; i++) selected.add(i);
    if (selected.size > 20) return [];
  }
  return [...selected].sort((a,b)=>a-b);
}

export function verified(order: {order_id:string; order_status:string; order_currency:string; order_amount:number}, id:string, amount:number) {
  return order.order_id === id && order.order_status === "PAID" &&
    order.order_currency === "INR" && Number(order.order_amount) === amount;
}
