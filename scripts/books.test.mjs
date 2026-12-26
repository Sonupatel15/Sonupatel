import assert from "node:assert/strict";
import test from "node:test";
import {
  books,
  booksRead,
  currentlyReadingBooks,
  clampProgressPercent,
  formatBookStatus,
  formatReadingDates,
} from "../src/content/books.ts";

test("includes the six confirmed read books and one currently reading book without unconfirmed titles", () => {
  assert.deepEqual(
    booksRead.map((book) => [book.title, book.author]),
    [
      ["The Psychology of Money", "Morgan Housel"],
      ["Start With Why", "Simon Sinek"],
      ["The Almanack of Naval Ravikant", "Eric Jorgenson"],
      ["The Five Dysfunctions of a Team", "Patrick Lencioni"],
      ["Aparoksha (Kannada)", "Sahana Vijayakumar"],
      ["Men Are from Mars, Women Are from Venus", "John Gray"],
    ],
  );
  assert.deepEqual(
    currentlyReadingBooks.map((book) => [book.title, book.author]),
    [
      [
        "How to Measure Anything: Finding the Value of Intangibles in Business",
        "Douglas W. Hubbard",
      ],
    ],
  );
  assert.doesNotMatch(JSON.stringify(books), /Richard Quadrat|A lot of not giving/i);
});

test("uses unique slugs, verified cover URLs, summaries, structured concepts, topics, and editable personal notes", () => {
  const ids = books.map((book) => book.id);
  assert.equal(new Set(ids).size, books.length);
  for (const book of books) {
    assert.match(book.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(book.cover?.src.startsWith("https://"), `Missing cover URL for ${book.id}`);
    assert.equal(book.rating, null);
    assert.equal(book.notes, undefined);
    assert.ok(book.summary && book.summary.trim().length > 20, `Missing summary for ${book.id}`);
    assert.ok(book.topics.length >= 3, `Missing topic tags for ${book.id}`);
    assert.ok(book.concepts.length >= 3, `Missing core concepts for ${book.id}`);
    for (const concept of book.concepts) {
      assert.ok(concept.title.trim().length > 0 && concept.detail.trim().length > 0);
    }
  }
});

test("formats book status, reading dates, and clamped progress percentages", () => {
  assert.equal(formatBookStatus("read"), "Read");
  assert.equal(formatBookStatus("reading"), "Currently Reading");
  assert.equal(formatReadingDates({}), null);
  assert.equal(formatReadingDates({ startedAt: "Jan 2026" }), "Started Jan 2026");
  assert.equal(formatReadingDates({ finishedAt: "Feb 2026" }), "Finished Feb 2026");
  assert.equal(
    formatReadingDates({ startedAt: "Jan 2026", finishedAt: "Feb 2026" }),
    "Jan 2026 to Feb 2026",
  );
  assert.equal(clampProgressPercent(undefined), null);
  assert.equal(clampProgressPercent(-5), 0);
  assert.equal(clampProgressPercent(42.6), 43);
  assert.equal(clampProgressPercent(120), 100);
});
