export type BookStatus = "read" | "reading";

export type BookProgress = {
  percent?: number;
  label?: string;
};

export type BookCoverImage = {
  src: string;
  alt: string;
};

export type BookConcept = {
  title: string;
  detail: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
  cover?: BookCoverImage;
  rating: number | null;
  startedAt?: string;
  finishedAt?: string;
  progress?: BookProgress;
  currentChapter?: string;
  readingGoal?: string;
  topics: string[];
  summary?: string;
  notes?: string;
  concepts: BookConcept[];
  quotes: string[];
};

// Edit ratings (1 to 5), reading dates, progress, currentChapter, readingGoal,
// summaries, personal notes, concepts, and quotes directly in this list.
export const books: Book[] = [
  {
    id: "the-psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    status: "read",
    cover: {
      src: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg?default=false",
      alt: "Book cover of The Psychology of Money by Morgan Housel",
    },
    rating: null,
    topics: ["Personal finance", "Behavior", "Investing", "Decision making"],
    summary:
      "Explores how personal history, emotions, ego, and incentives shape financial decisions more than spreadsheets or formulas, through 19 short stories about saving, investing, and risk.",
    concepts: [
      {
        title: "Behavior over intelligence",
        detail: "Financial success depends more on patience, discipline, and emotional control than on technical formulas.",
      },
      {
        title: "Compounding and time",
        detail: "Long time horizons drive most investment returns; avoiding forced exits matters more than chasing peak annual gains.",
      },
      {
        title: "Getting wealthy vs. staying wealthy",
        detail: "Building wealth takes optimism and risk; keeping wealth requires humility, frugality, and a margin of safety.",
      },
      {
        title: "Room for error",
        detail: "Plan for plans not going according to plan by holding cash reserves and avoiding single points of failure.",
      },
      {
        title: "Freedom as the highest dividend",
        detail: "True wealth is the savings you do not spend, giving you control over your time and choices.",
      },
    ],
    quotes: [
      "Doing well with money has a little to do with how smart you are and a lot to do with how you behave.",
      "Wealth is what you don't see.",
      "The highest form of wealth is the ability to wake up every morning and say, 'I can do whatever I want today.'",
    ],
  },
  {
    id: "start-with-why",
    title: "Start With Why",
    author: "Simon Sinek",
    status: "read",
    cover: {
      src: "https://covers.openlibrary.org/b/isbn/9781591846444-L.jpg?default=false",
      alt: "Book cover of Start With Why by Simon Sinek",
    },
    rating: null,
    topics: ["Leadership", "Purpose", "Strategy", "Communication"],
    summary:
      "Introduces the Golden Circle framework (Why, How, What) to explain why certain leaders and organizations inspire lasting loyalty while others rely on short-term incentives.",
    concepts: [
      {
        title: "The Golden Circle (Why, How, What)",
        detail: "Inspiring leaders communicate from the inside out: start with purpose (Why), follow with principles and process (How), and finish with the product or output (What).",
      },
      {
        title: "Inspiration vs. manipulation",
        detail: "Price drops, fear, peer pressure, and promotions create short-term transactions, whereas a clear Why builds repeat trust and loyalty.",
      },
      {
        title: "The Law of Diffusion of Innovation",
        detail: "Mass adoption happens only after innovators and early adopters believe in a cause and carry it to the majority.",
      },
      {
        title: "Clarity, discipline, and consistency",
        detail: "Clarity of Why, discipline of How, and consistency of What keep an organization authentic as it scales.",
      },
    ],
    quotes: [
      "People don't buy what you do; they buy why you do it.",
      "There are only two ways to influence human behavior: you can manipulate it or you can inspire it.",
      "Working hard for something we don't care about is called stress: working hard for something we love is called passion.",
    ],
  },
  {
    id: "the-almanack-of-naval-ravikant",
    title: "The Almanack of Naval Ravikant",
    author: "Eric Jorgenson",
    status: "read",
    cover: {
      src: "https://covers.openlibrary.org/b/isbn/9781544514215-L.jpg?default=false",
      alt: "Book cover of The Almanack of Naval Ravikant by Eric Jorgenson",
    },
    rating: null,
    topics: ["Wealth", "Leverage", "Judgment", "Philosophy"],
    summary:
      "A curated collection of Naval Ravikant's essays, interviews, and tweets organized into two parts: building long-term wealth through leverage and judgment, and cultivating personal happiness.",
    concepts: [
      {
        title: "Wealth vs. money and status",
        detail: "Wealth means owning equity and assets that earn while you sleep, rather than trading hours for a salary or competing in zero-sum status games.",
      },
      {
        title: "Specific knowledge",
        detail: "Skills built from genuine curiosity and hands-on experience that cannot be easily trained in a classroom or automated away.",
      },
      {
        title: "Permissionless leverage",
        detail: "Code and media replicate work at near-zero marginal cost without needing permission from capital or labor.",
      },
      {
        title: "Accountability and judgment",
        detail: "Taking ownership under your own name attracts leverage, and sound judgment multiplies the return on every decision.",
      },
      {
        title: "Happiness as a skill",
        detail: "Peace and contentment are built deliberately by reducing unnecessary desires and practicing presence.",
      },
    ],
    quotes: [
      "Seek wealth, not money or status. Wealth is having assets that earn while you sleep.",
      "Specific knowledge is knowledge you cannot be trained for. If society can train you, it can train someone else and replace you.",
      "Play long-term games with long-term people.",
    ],
  },
  {
    id: "the-five-dysfunctions-of-a-team",
    title: "The Five Dysfunctions of a Team",
    author: "Patrick Lencioni",
    status: "read",
    cover: {
      src: "https://covers.openlibrary.org/b/isbn/9780787960759-L.jpg?default=false",
      alt: "Book cover of The Five Dysfunctions of a Team by Patrick Lencioni",
    },
    rating: null,
    topics: ["Teamwork", "Leadership", "Management", "Culture"],
    summary:
      "A leadership fable about a struggling executive team that outlines a five-layer pyramid of dysfunctions preventing groups from collaborating effectively and delivering collective results.",
    concepts: [
      {
        title: "1. Absence of trust",
        detail: "Team members hesitate to admit mistakes, weaknesses, or gaps in knowledge, which prevents open collaboration.",
      },
      {
        title: "2. Fear of conflict",
        detail: "Without vulnerability-based trust, teams settle for artificial harmony and avoid candid debate about ideas.",
      },
      {
        title: "3. Lack of commitment",
        detail: "When people do not voice their views openly during debate, they rarely buy into final decisions even if they nod in meetings.",
      },
      {
        title: "4. Avoidance of accountability",
        detail: "Without clear commitment to a shared plan, teammates hesitate to call out missed standards or unproductive behavior.",
      },
      {
        title: "5. Inattention to results",
        detail: "When accountability breaks down, individual ego, career status, or departmental goals override collective team outcomes.",
      },
    ],
    quotes: [
      "Not finance. Not strategy. Not technology. It is teamwork that remains the ultimate competitive advantage, both because it is so powerful and so rare.",
      "If everything is important, then nothing is.",
    ],
  },
  {
    id: "aparoksha-kannada",
    title: "Aparoksha (Kannada)",
    author: "Sahana Vijayakumar",
    status: "read",
    cover: {
      src: "https://sahityabooks.com/wp-content/uploads/2026/11/WhatsApp-Image-2026-11-03-at-4.56.02-PM.jpeg",
      alt: "Book cover of Aparoksha (Kannada) by Sahana Vijayakumar",
    },
    rating: null,
    topics: ["Kannada literature", "Fiction", "Relationships", "Reflection"],
    summary:
      "A Kannada novel by Sahana Vijayakumar exploring human relationships, inner reflection, cultural roots, and the contrast between direct personal experience and secondhand perception.",
    concepts: [
      {
        title: "Direct experience (Aparoksha)",
        detail: "Contrasts surface appearances and secondhand opinions with direct, lived understanding.",
      },
      {
        title: "Family and social expectations",
        detail: "Examines how unspoken norms, assumptions, and obligations shape decisions within families and communities.",
      },
      {
        title: "Memory and personal responsibility",
        detail: "Follows grounded character journeys that reflect on accountability, resilience, and self-awareness.",
      },
    ],
    quotes: [],
  },
  {
    id: "men-are-from-mars-women-are-from-venus",
    title: "Men Are from Mars, Women Are from Venus",
    author: "John Gray",
    status: "read",
    cover: {
      src: "https://covers.openlibrary.org/b/isbn/9780060574215-L.jpg?default=false",
      alt: "Book cover of Men Are from Mars, Women Are from Venus by John Gray",
    },
    rating: null,
    topics: ["Relationships", "Communication", "Psychology"],
    summary:
      "Uses the metaphor of two different planets to examine common communication gaps, emotional needs, and stress responses between partners, offering practical ways to reduce misunderstandings.",
    concepts: [
      {
        title: "Different stress responses",
        detail: "Some partners cope with stress by retreating quietly to solve problems alone, while others feel relief by talking openly about their feelings.",
      },
      {
        title: "Empathy before solutions",
        detail: "Listening to understand before offering unsolicited advice helps a partner feel heard rather than dismissed.",
      },
      {
        title: "Core emotional needs",
        detail: "Partners often prioritize different expressions of support, such as care and understanding alongside trust and appreciation.",
      },
      {
        title: "Direct communication",
        detail: "Stating needs clearly instead of expecting a partner to guess unspoken cues prevents recurring resentment.",
      },
    ],
    quotes: [
      "To feel better, Martians go to their caves to solve problems alone.",
      "To feel better, Venusians get together and openly talk about their problems.",
    ],
  },
  {
    id: "how-to-measure-anything",
    title: "How to Measure Anything: Finding the Value of Intangibles in Business",
    author: "Douglas W. Hubbard",
    status: "reading",
    cover: {
      src: "https://covers.openlibrary.org/b/isbn/9781118539279-L.jpg?default=false",
      alt: "Book cover of How to Measure Anything by Douglas W. Hubbard",
    },
    rating: null,
    topics: ["Decision analysis", "Probability", "Metrics", "Risk"],
    summary:
      "Challenges the idea that business intangibles such as risk, software quality, or customer satisfaction cannot be quantified, presenting practical probabilistic and sampling methods to reduce uncertainty for better decisions.",
    concepts: [
      {
        title: "Measurement as uncertainty reduction",
        detail: "Measurement does not mean exact certainty; any observation that measurably narrows your uncertainty range counts as a measurement.",
      },
      {
        title: "The Clarifying Chain",
        detail: "If something matters to a decision, it must have observable consequences, and anything observable can be measured in some amount.",
      },
      {
        title: "Value of Information (VOI)",
        detail: "Before collecting data, calculate how much reducing uncertainty is actually worth to the decision at hand.",
      },
      {
        title: "Calibrated estimation and the Rule of Five",
        detail: "Calibrated probability ranges and small random samples (even five observations) often eliminate far more uncertainty than expected.",
      },
    ],
    quotes: [
      "Measurement is a quantitatively expressed reduction of uncertainty based on one or more observations.",
      "You have more data than you think. You need less data than you think.",
    ],
  },
];

export const booksRead = books.filter((book) => book.status === "read");
export const currentlyReadingBooks = books.filter((book) => book.status === "reading");

export function formatBookStatus(status: BookStatus): string {
  return status === "read" ? "Read" : "Currently Reading";
}

export function formatReadingDates(book: Pick<Book, "startedAt" | "finishedAt">): string | null {
  if (book.startedAt && book.finishedAt) {
    return `${book.startedAt} to ${book.finishedAt}`;
  }
  if (book.finishedAt) {
    return `Finished ${book.finishedAt}`;
  }
  if (book.startedAt) {
    return `Started ${book.startedAt}`;
  }
  return null;
}

export function clampProgressPercent(percent: number | undefined): number | null {
  if (typeof percent !== "number" || !Number.isFinite(percent)) {
    return null;
  }
  return Math.max(0, Math.min(100, Math.round(percent)));
}
