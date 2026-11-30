// Bitburner 3 renamed these methods. Keep the calls explicit for RAM analysis.
export function hasWseAccount(ns) {
  return typeof ns.stock.hasWseAccount === "function"
    ? ns.stock.hasWseAccount()
    : ns.stock.hasWSEAccount();
}

export function hasTixAccess(ns) {
  if (typeof ns.stock.hasTixApiAccess === "function") {
    return ns.stock.hasTixApiAccess();
  }
  return ns.stock.hasWSEAccount() && ns.stock.hasTIXAPIAccess();
}

export function has4SAccess(ns) {
  return typeof ns.stock.has4SDataTixApi === "function"
    ? ns.stock.has4SDataTixApi()
    : ns.stock.has4SDataTIXAPI();
}

export function formatMoney(ns, value, format) {
  if (!ns.format && typeof ns.nFormat === "function") {
    return ns.nFormat(value, format);
  }

  const units = ["", "k", "m", "b", "t", "q", "Q", "s", "S", "o", "n"];
  let index = 0;
  let amount = Math.abs(value);
  while (format.endsWith("a") && amount >= 1000 && index < units.length - 1) {
    amount /= 1000;
    index++;
  }
  const decimals = format.match(/\.(0+)/)?.[1].length ?? 0;
  const sign = value < 0 ? "-" : "";
  const currency = format.startsWith("$") ? "$" : "";
  return `${sign}${currency}${amount.toFixed(decimals)}${units[index]}`;
}
