(() => {
  "use strict";

  const numberFormat = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 0 });
  const readNumber = (id) => {
    const value = document.getElementById(id).value.trim();
    return value === "" ? NaN : Number(value);
  };
  const show = (id, value) => {
    document.getElementById(id).textContent = Number.isFinite(value) ? numberFormat.format(value) : "—";
  };
  const setError = (id, message) => {
    document.getElementById(id).textContent = message;
  };

  function calculateEffectivePrice() {
    const listPrice = readNumber("list-price");
    const discount = readNumber("discount");
    const fees = readNumber("fees");
    const pointsRate = readNumber("points-rate");
    const pointsValue = readNumber("points-value");
    const valid = Number.isFinite(listPrice) && listPrice >= 0
      && Number.isFinite(discount) && discount >= 0 && discount <= listPrice
      && Number.isFinite(fees) && fees >= 0
      && Number.isFinite(pointsRate) && pointsRate >= 0 && pointsRate <= 100
      && Number.isFinite(pointsValue) && pointsValue >= 0 && pointsValue <= 100;

    if (!valid) {
      setError("price-error", "入力値を確認してください。値引きは表示価格以下、還元率・ポイント価値は0〜100%です。");
      show("effective-price", NaN);
      show("payable-price", NaN);
      show("points-worth", NaN);
      return;
    }

    setError("price-error", "");
    const discountedPrice = Math.max(listPrice - discount, 0);
    const pointEligibleAmount = Math.max(discountedPrice - 0, 0);
    const payable = pointEligibleAmount + fees;
    const pointsWorth = pointEligibleAmount * (pointsRate / 100) * (pointsValue / 100);
    const effective = Math.max(payable - pointsWorth, 0);

    show("payable-price", payable);
    show("points-worth", pointsWorth);
    show("effective-price", effective);
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  ["list-price", "discount", "fees", "points-rate", "points-value"].forEach((id) => {
    document.getElementById(id).addEventListener("input", calculateEffectivePrice);
  });
  calculateEffectivePrice();
})();
