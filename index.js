import Freecurrencyapi from "@everapi/freecurrencyapi-js";

const freecurrencyapi = new Freecurrencyapi(
  "fca_live_olzLt8g0WXczomDgPaWzWVb9VpHgIYSjbljBrxxr"
);

export async function currencyConverter(fromCurr, toCurr, units) {
  const res = await freecurrencyapi.latest({
    base_currency: fromCurr,
    currencies: toCurr,
  });
  console.log("");
  return res.data[toCurr] * units;
}

// const cal = currencyConverter("USD", "INR", 5);
// console.log(cal, "iuytre");
