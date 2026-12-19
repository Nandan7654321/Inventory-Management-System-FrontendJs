export function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value);
}

export function formatDate(value) {
  // The backend stores UTC. If the text has no "Z" or offset, add the "Z"
  // so the browser converts it to local time correctly.
  const text = /Z|[+-]\d\d:\d\d$/.test(value) ? value : value + "Z";
  return new Date(text).toLocaleString("en-IN");
}
