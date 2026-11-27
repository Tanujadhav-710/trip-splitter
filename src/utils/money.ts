
// Convert rupees into paise
export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

// Convert paise into rupees
export function paiseToRupees(paise: number): number {
  return paise / 100;
}

// Format paise into Indian currency format
export function formatMoney(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(paiseToRupees(paise));
}
