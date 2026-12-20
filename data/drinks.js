/* The Berlin search for the best espresso martini and amaretto sour. One entry per drink, per visit.
   Fields: drink ("espresso" or "amaretto"), bar, area, date (YYYY-MM-DD), price (euros, optional),
   scores: each person's scores out of 10. With categories: { Me: { glass: 8, foam: 9, … } }. Without: { Me: 8 }.
   Judges: Me, Airinë, Valerie (only when visiting). Leave out anyone who wasn't there; they don't affect the average.
   details: what it actually was, per category, e.g. { glass: "Chilled coupe", coffee: "Fresh espresso" } (optional),
   note (optional).
   A person's score is the average of their categories; a bar's score is the average of everyone's, over every visit. */

/* What each drink is judged on. Every category counts the same. Empty = one overall score. */
window.DRINK_CATEGORIES = {
  espresso: [
    { id: "glass",       name: "Glass and presentation", what: "Type of glass, chilled or not, temperature on arrival, overall look." },
    { id: "ingredients", name: "Ingredients",            what: "What's in it, the types used, seasonal additions, and how experimental or original it is." },
    { id: "balance",     name: "Balance",                what: "Ratios, sweetness and boozy-ness." },
    { id: "coffee",      name: "Coffee",                 what: "Richness and source: fresh espresso, cold brew or liqueur." },
    { id: "foam",        name: "Foam",                   what: "Silkiness and how long it lasts." },
    { id: "price",       name: "Price",                  what: "Cost against what you get." },
  ],
  amaretto: [
    { id: "glass",       name: "Glass and presentation", what: "Type of glass (rocks or coupe), ice quality if on the rocks, chilled or not, garnish, overall look." },
    { id: "ingredients", name: "Ingredients",            what: "What's in it, bourbon or not, fresh lemon or sour mix, seasonal additions, how original it is." },
    { id: "balance",     name: "Balance",                what: "Sour against sweet, how much almond comes through, ratios and boozy-ness." },
    { id: "almond",      name: "Almond",                 what: "How real it tastes (marzipan and toasted nut versus candy or syrup) and how rich it is." },
    { id: "foam",        name: "Foam",                   what: "Silkiness and how long it lasts." },
    { id: "price",       name: "Price",                  what: "Cost against what you get." },
  ],
};

/* Every bar on the list, scored or not. Use the same name here and in DRINKS below.
   If a bar only makes one of the two, add serves: ["espresso"] or serves: ["amaretto"]; the other shows "Not served". */
window.DRINK_BARS = [
  { name: "Fabelhaft", area: "Kreuzberg", street: "Schönleinstraße 6" },
  { name: "Zacharias Tagesbar", area: "Prenzlauer Berg", street: "Oderberger Straße 7", serves: ["espresso"] },
  { name: "Pinci", area: "Mitte", street: "Große Hamburger Straße 42" },
  { name: "Le Coronarie", area: "Mitte", street: "Auguststraße 53" },
];

/* Scored drinks go here. Example:
  { drink: "espresso", bar: "Pinci", area: "Mitte", date: "2026-12-12", price: 12,
    scores: { Me: { glass: 9, ingredients: 8, balance: 9, coffee: 10, foam: 9, price: 8 } },
    details: { glass: "Chilled coupe", coffee: "Fresh espresso" }, note: "Not too sweet." },
*/
window.DRINKS = [
  { drink: "espresso", bar: "Fabelhaft", area: "Kreuzberg",
    scores: {
      Me: { glass: 7, ingredients: 7, balance: 8, coffee: 7, foam: 8 },   // price: not known yet
      Valerie: { glass: 8, ingredients: 9, balance: 10, coffee: 9, foam: 8 },   // price: not known yet
    } },
  { drink: "espresso", bar: "Zacharias Tagesbar", area: "Prenzlauer Berg",
    scores: {
      Me: { glass: 9.5, ingredients: 9, balance: 9, coffee: 9, foam: 8 },   // price: not known yet
      Valerie: { glass: 9.5, ingredients: 9, balance: 10, coffee: 9, foam: 8.5 },   // price: not known yet
    } },
  { drink: "espresso", bar: "Pinci", area: "Mitte",
    scores: {
      Me: { glass: 8, ingredients: 5, balance: 5, coffee: 6, foam: 3 },   // price: not known yet
      Valerie: { glass: 6, ingredients: 7, balance: 5, coffee: 5, foam: 5 },   // price: not known yet
    } },
  { drink: "espresso", bar: "Le Coronarie", area: "Mitte",
    scores: {
      Me: { glass: 7, ingredients: 7, balance: 7, coffee: 7, foam: 8 },   // price: not known yet
      Valerie: { glass: 7.5, ingredients: 8, balance: 7.5, coffee: 8, foam: 6 },   // price: not known yet
    } },
  { drink: "amaretto", bar: "Fabelhaft", area: "Kreuzberg",
    scores: {
      Me: { glass: 9, ingredients: 9, balance: 8, almond: 8, foam: 9 },   // price: not known yet
      Valerie: { glass: 9.5, ingredients: 9, balance: 9, almond: 9.5, foam: 9, price: 8 },
    } },
  { drink: "amaretto", bar: "Pinci", area: "Mitte",
    scores: {
      Me: { glass: 6, ingredients: 7, balance: 5, almond: 7, foam: 6 },   // price: not known yet
    } },
  { drink: "amaretto", bar: "Le Coronarie", area: "Mitte",
    scores: {
      Me: { glass: 7, ingredients: 8, balance: 8, almond: 8, foam: 6 },   // price: not known yet
    } },
];
