// Publications, from the December 2024 CV. Topics drive the filter on the Research page.
const TOPICS = {
  ar: "Aristotle",
  aug: "Augustine",
  pwl: "Philosophy as a way of life",
  neo: "Neoplatonism and medieval",
  rel: "Philosophy of religion",
};

const GRIMM = "With Stephen R. Grimm.";

const book = {
  title: "Aristotle’s On the Soul: A Critical Guide",
  titleHtml: "Aristotle’s <i>On the Soul</i>: A Critical Guide",
  role: "Editor",
  publisher: "Cambridge University Press",
  year: 2022,
  note: "Paperback 2024. Includes my Introduction and “The Separability of Nous.”",
};

const articles = [
  [2022, "Knowing in Aristotle Part 1: Epistēmē, Nous, and Non-Rational Cognitive States", "", "Philosophy Compass", "17.1", "ar"],
  [2022, "Knowing in Aristotle Part 2: Technē, Phronēsis, Sophia, and Divine Cognitive Activities", "", "Philosophy Compass", "17.1", "ar"],
  [2022, "To What Extent Must Creatures Return to the One?", "", "Oxford Studies in Philosophy of Religion", "10", "neo rel"],
  [2022, "Endurance, Acceptance, or Constitutional Gratitude: Non-Theistic and Theistic Attitudes to Suffering", "", "Religions", "13.10", "rel"],
  [2021, "What is Philosophy as a Way of Life? Why Philosophy as a Way of Life?", GRIMM, "European Journal of Philosophy", "29.1", "pwl"],
  [2020, "Living Without a Soul: Why God and the Heavenly Movers Fall Outside of Aristotle’s Psychology", "", "Phronesis", "65.3", "ar"],
  [2020, "What Does the Happy Life Require? Augustine on What the Summum Bonum Includes", "", "Oxford Studies in Medieval Philosophy", "8", "aug pwl"],
  [2020, "What it Takes to Live Philosophically: Or, How to Progress in the Art of Living", GRIMM, "Metaphilosophy", "51.2–3", "pwl"],
  [2020, "Accounting for the Whole: Why Pantheism Is on a Metaphysical Par with Complex Theism", "", "Faith and Philosophy", "37.2", "rel"],
  [2018, "Why the View of Intellect in De Anima I.4 Isn’t Aristotle’s Own", "", "British Journal for the History of Philosophy", "26.2", "ar"],
  [2018, "Why Continuous Motions Cannot Be Composed of Sub-motions: Aristotle on Change, Rest, and Actual and Potential Middles", "", "Apeiron", "51.1", "ar"],
  [2018, "How Could Prayer Make a Difference? Discussion of Scott A. Davison, Petitionary Prayer: A Philosophical Investigation", "", "European Journal for Philosophy of Religion", "10.2", "rel"],
  [2017, "Why the One Cannot Have Parts: Plotinus on Divine Simplicity, Ontological Independence, and Perfect Being Theology", "", "The Philosophical Quarterly", "67.269", "neo rel"],
  [2016, "Getting Things Less Wrong: Religion and the Role of Communities in Successfully Transmitting Beliefs", "", "Res Philosophica", "93.3", "rel"],
  [2016, "When and Why Understanding Needs Phantasmata: A Moderate Interpretation of Aristotle’s De Memoria and De Anima on the Role of Images in Intellectual Activities", "", "Phronesis", "61.3", "ar"],
  [2014, "Nous in Aristotle’s De Anima", "", "Philosophy Compass", "9.9", "ar"],
  [2014, "God, Causality, and Petitionary Prayer", "", "Faith and Philosophy", "31.1", "rel"],
  [2013, "There Must Be a First: Why Thomas Aquinas Rejects Infinite, Essentially Ordered, Causal Series", "", "British Journal for the History of Philosophy", "21.5", "neo rel"],
  [2013, "Why the Intellect Cannot Have a Bodily Organ: De Anima 3.4", "", "Phronesis", "58.4", "ar"],
].map(([year, title, pre, journal, vol, tags]) => ({ year, title, pre, journal, vol, tags: tags.split(" ") }));

const chapters = [
  ["Forthcoming", "Philosophy as a Way of Life in Early Christianity", "The Handbook of Philosophy as a Way of Life", "ed. Marta Faustino. Oxford University Press", "aug pwl"],
  ["Forthcoming", "Thinkers and the Super-Thinker: Human and Divine Essences, Understanding, and Reflexivity", "Thinking as Being", "ed. Thérèse Scarpelli Cory. Springer", "ar neo"],
  ["Forthcoming", "Does Augustine Give Up Wisdom for Faith? The Relationship Between Philosophical and Religious Ways of Life", "Philosophy as a Way of Life: New Research Directions", "ed. Matthew Sharpe. Brill", "aug pwl"],
  ["2022", "The Separability of Nous", "Aristotle’s On the Soul: A Critical Guide", "Cambridge University Press", "ar"],
  ["2022", "Introduction", "Aristotle’s On the Soul: A Critical Guide", "Cambridge University Press", "ar"],
].map(([year, title, volume, detail, tags]) => ({ year, title, volume, detail, tags: tags.split(" ") }));

const groups = [];
for (const a of articles) {
  let g = groups[groups.length - 1];
  if (!g || g.year !== a.year) groups.push((g = { year: a.year, items: [] }));
  g.items.push(a);
}

const count = (t) => articles.filter((a) => a.tags.includes(t)).length + chapters.filter((c) => c.tags.includes(t)).length;
const topics = [{ key: "all", label: "All", n: articles.length + chapters.length }]
  .concat(Object.entries(TOPICS).map(([key, label]) => ({ key, label, n: count(key) })));

// Shown on the home page.
const selected = [articles[1], articles[4], articles[5], articles[6]];

export default { book, articles, chapters, groups, topics, TOPICS, selected };
