import conditions from "../data/conditions.json" with { type: "json" };
import actions from "../data/actions.json" with { type: "json" };
import authors from "../data/authors.json" with { type: "json" };

const randomEl = (arr) => arr[Math.floor(Math.random() * arr.length)]; // returns random array element

export const generateQuote = () =>
  `if ${randomEl(conditions)}, then ${randomEl(actions)} - ${randomEl(authors)}`;
