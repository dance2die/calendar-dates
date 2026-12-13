import vm from "node:vm";
import { describe, expect, test } from "vitest";
import CalendarDates from "../src/index";

// "sut" means "System Under Test".
const sut = new CalendarDates();

const april2018 = new Date(2018, 3);
const may2018 = new Date(2018, 4);
const december2018 = new Date(2018, 11);
const january2019 = new Date(2019, 0);

const makeDate = (year: number, month: number, day: number): Date => {
  const date = new Date(2000, 0, 1, 12, 0, 0, 0);
  date.setFullYear(year, month, day);
  return date;
};

test("Previous year's December ISO month should be 12 not 0", () => {
  const expected = [
    { date: 30, iso: "2018-12-30", type: "previous" },
    { date: 31, iso: "2018-12-31", type: "previous" },
    { date: 1, iso: "2019-01-01", type: "current" },
    { date: 2, iso: "2019-01-02", type: "current" },
    { date: 3, iso: "2019-01-03", type: "current" },
    { date: 4, iso: "2019-01-04", type: "current" },
    { date: 5, iso: "2019-01-05", type: "current" },
    { date: 6, iso: "2019-01-06", type: "current" },
    { date: 7, iso: "2019-01-07", type: "current" },
    { date: 8, iso: "2019-01-08", type: "current" },
    { date: 9, iso: "2019-01-09", type: "current" },
    { date: 10, iso: "2019-01-10", type: "current" },
    { date: 11, iso: "2019-01-11", type: "current" },
    { date: 12, iso: "2019-01-12", type: "current" },
    { date: 13, iso: "2019-01-13", type: "current" },
    { date: 14, iso: "2019-01-14", type: "current" },
    { date: 15, iso: "2019-01-15", type: "current" },
    { date: 16, iso: "2019-01-16", type: "current" },
    { date: 17, iso: "2019-01-17", type: "current" },
    { date: 18, iso: "2019-01-18", type: "current" },
    { date: 19, iso: "2019-01-19", type: "current" },
    { date: 20, iso: "2019-01-20", type: "current" },
    { date: 21, iso: "2019-01-21", type: "current" },
    { date: 22, iso: "2019-01-22", type: "current" },
    { date: 23, iso: "2019-01-23", type: "current" },
    { date: 24, iso: "2019-01-24", type: "current" },
    { date: 25, iso: "2019-01-25", type: "current" },
    { date: 26, iso: "2019-01-26", type: "current" },
    { date: 27, iso: "2019-01-27", type: "current" },
    { date: 28, iso: "2019-01-28", type: "current" },
    { date: 29, iso: "2019-01-29", type: "current" },
    { date: 30, iso: "2019-01-30", type: "current" },
    { date: 31, iso: "2019-01-31", type: "current" },
    { date: 1, iso: "2019-02-01", type: "next" },
    { date: 2, iso: "2019-02-02", type: "next" },
    { date: 3, iso: "2019-02-03", type: "next" },
    { date: 4, iso: "2019-02-04", type: "next" },
    { date: 5, iso: "2019-02-05", type: "next" },
    { date: 6, iso: "2019-02-06", type: "next" },
    { date: 7, iso: "2019-02-07", type: "next" },
    { date: 8, iso: "2019-02-08", type: "next" },
    { date: 9, iso: "2019-02-09", type: "next" },
  ];
  return sut
    .getDates(january2019)
    .then((actual) => expect(actual).toEqual(expected));
});

test("Previous year's matrix December ISO month should be 12 not 0", () => {
  const expected = [
    [
      { date: 30, iso: "2018-12-30", type: "previous" },
      { date: 31, iso: "2018-12-31", type: "previous" },
      { date: 1, iso: "2019-01-01", type: "current" },
      { date: 2, iso: "2019-01-02", type: "current" },
      { date: 3, iso: "2019-01-03", type: "current" },
      { date: 4, iso: "2019-01-04", type: "current" },
      { date: 5, iso: "2019-01-05", type: "current" },
    ],
    [
      { date: 6, iso: "2019-01-06", type: "current" },
      { date: 7, iso: "2019-01-07", type: "current" },
      { date: 8, iso: "2019-01-08", type: "current" },
      { date: 9, iso: "2019-01-09", type: "current" },
      { date: 10, iso: "2019-01-10", type: "current" },
      { date: 11, iso: "2019-01-11", type: "current" },
      { date: 12, iso: "2019-01-12", type: "current" },
    ],
    [
      { date: 13, iso: "2019-01-13", type: "current" },
      { date: 14, iso: "2019-01-14", type: "current" },
      { date: 15, iso: "2019-01-15", type: "current" },
      { date: 16, iso: "2019-01-16", type: "current" },
      { date: 17, iso: "2019-01-17", type: "current" },
      { date: 18, iso: "2019-01-18", type: "current" },
      { date: 19, iso: "2019-01-19", type: "current" },
    ],
    [
      { date: 20, iso: "2019-01-20", type: "current" },
      { date: 21, iso: "2019-01-21", type: "current" },
      { date: 22, iso: "2019-01-22", type: "current" },
      { date: 23, iso: "2019-01-23", type: "current" },
      { date: 24, iso: "2019-01-24", type: "current" },
      { date: 25, iso: "2019-01-25", type: "current" },
      { date: 26, iso: "2019-01-26", type: "current" },
    ],
    [
      { date: 27, iso: "2019-01-27", type: "current" },
      { date: 28, iso: "2019-01-28", type: "current" },
      { date: 29, iso: "2019-01-29", type: "current" },
      { date: 30, iso: "2019-01-30", type: "current" },
      { date: 31, iso: "2019-01-31", type: "current" },
      { date: 1, iso: "2019-02-01", type: "next" },
      { date: 2, iso: "2019-02-02", type: "next" },
    ],
    [
      { date: 3, iso: "2019-02-03", type: "next" },
      { date: 4, iso: "2019-02-04", type: "next" },
      { date: 5, iso: "2019-02-05", type: "next" },
      { date: 6, iso: "2019-02-06", type: "next" },
      { date: 7, iso: "2019-02-07", type: "next" },
      { date: 8, iso: "2019-02-08", type: "next" },
      { date: 9, iso: "2019-02-09", type: "next" },
    ],
  ];
  return sut
    .getMatrix(january2019)
    .then((actual) => expect(actual).toEqual(expected));
});

test("Next year's January should be 1 not 13", () => {
  const expected = [
    { date: 25, iso: "2018-11-25", type: "previous" },
    { date: 26, iso: "2018-11-26", type: "previous" },
    { date: 27, iso: "2018-11-27", type: "previous" },
    { date: 28, iso: "2018-11-28", type: "previous" },
    { date: 29, iso: "2018-11-29", type: "previous" },
    { date: 30, iso: "2018-11-30", type: "previous" },
    { date: 1, iso: "2018-12-01", type: "current" },
    { date: 2, iso: "2018-12-02", type: "current" },
    { date: 3, iso: "2018-12-03", type: "current" },
    { date: 4, iso: "2018-12-04", type: "current" },
    { date: 5, iso: "2018-12-05", type: "current" },
    { date: 6, iso: "2018-12-06", type: "current" },
    { date: 7, iso: "2018-12-07", type: "current" },
    { date: 8, iso: "2018-12-08", type: "current" },
    { date: 9, iso: "2018-12-09", type: "current" },
    { date: 10, iso: "2018-12-10", type: "current" },
    { date: 11, iso: "2018-12-11", type: "current" },
    { date: 12, iso: "2018-12-12", type: "current" },
    { date: 13, iso: "2018-12-13", type: "current" },
    { date: 14, iso: "2018-12-14", type: "current" },
    { date: 15, iso: "2018-12-15", type: "current" },
    { date: 16, iso: "2018-12-16", type: "current" },
    { date: 17, iso: "2018-12-17", type: "current" },
    { date: 18, iso: "2018-12-18", type: "current" },
    { date: 19, iso: "2018-12-19", type: "current" },
    { date: 20, iso: "2018-12-20", type: "current" },
    { date: 21, iso: "2018-12-21", type: "current" },
    { date: 22, iso: "2018-12-22", type: "current" },
    { date: 23, iso: "2018-12-23", type: "current" },
    { date: 24, iso: "2018-12-24", type: "current" },
    { date: 25, iso: "2018-12-25", type: "current" },
    { date: 26, iso: "2018-12-26", type: "current" },
    { date: 27, iso: "2018-12-27", type: "current" },
    { date: 28, iso: "2018-12-28", type: "current" },
    { date: 29, iso: "2018-12-29", type: "current" },
    { date: 30, iso: "2018-12-30", type: "current" },
    { date: 31, iso: "2018-12-31", type: "current" },
    { date: 1, iso: "2019-01-01", type: "next" },
    { date: 2, iso: "2019-01-02", type: "next" },
    { date: 3, iso: "2019-01-03", type: "next" },
    { date: 4, iso: "2019-01-04", type: "next" },
    { date: 5, iso: "2019-01-05", type: "next" },
  ];
  return sut
    .getDates(december2018)
    .then((actual) => expect(actual).toEqual(expected));
});

test("Next year's matrix January should be 1 not 13", () => {
  const expected = [
    [
      { date: 25, iso: "2018-11-25", type: "previous" },
      { date: 26, iso: "2018-11-26", type: "previous" },
      { date: 27, iso: "2018-11-27", type: "previous" },
      { date: 28, iso: "2018-11-28", type: "previous" },
      { date: 29, iso: "2018-11-29", type: "previous" },
      { date: 30, iso: "2018-11-30", type: "previous" },
      { date: 1, iso: "2018-12-01", type: "current" },
    ],
    [
      { date: 2, iso: "2018-12-02", type: "current" },
      { date: 3, iso: "2018-12-03", type: "current" },
      { date: 4, iso: "2018-12-04", type: "current" },
      { date: 5, iso: "2018-12-05", type: "current" },
      { date: 6, iso: "2018-12-06", type: "current" },
      { date: 7, iso: "2018-12-07", type: "current" },
      { date: 8, iso: "2018-12-08", type: "current" },
    ],
    [
      { date: 9, iso: "2018-12-09", type: "current" },
      { date: 10, iso: "2018-12-10", type: "current" },
      { date: 11, iso: "2018-12-11", type: "current" },
      { date: 12, iso: "2018-12-12", type: "current" },
      { date: 13, iso: "2018-12-13", type: "current" },
      { date: 14, iso: "2018-12-14", type: "current" },
      { date: 15, iso: "2018-12-15", type: "current" },
    ],
    [
      { date: 16, iso: "2018-12-16", type: "current" },
      { date: 17, iso: "2018-12-17", type: "current" },
      { date: 18, iso: "2018-12-18", type: "current" },
      { date: 19, iso: "2018-12-19", type: "current" },
      { date: 20, iso: "2018-12-20", type: "current" },
      { date: 21, iso: "2018-12-21", type: "current" },
      { date: 22, iso: "2018-12-22", type: "current" },
    ],
    [
      { date: 23, iso: "2018-12-23", type: "current" },
      { date: 24, iso: "2018-12-24", type: "current" },
      { date: 25, iso: "2018-12-25", type: "current" },
      { date: 26, iso: "2018-12-26", type: "current" },
      { date: 27, iso: "2018-12-27", type: "current" },
      { date: 28, iso: "2018-12-28", type: "current" },
      { date: 29, iso: "2018-12-29", type: "current" },
    ],
    [
      { date: 30, iso: "2018-12-30", type: "current" },
      { date: 31, iso: "2018-12-31", type: "current" },
      { date: 1, iso: "2019-01-01", type: "next" },
      { date: 2, iso: "2019-01-02", type: "next" },
      { date: 3, iso: "2019-01-03", type: "next" },
      { date: 4, iso: "2019-01-04", type: "next" },
      { date: 5, iso: "2019-01-05", type: "next" },
    ],
  ];
  return sut
    .getMatrix(december2018)
    .then((actual) => expect(actual).toEqual(expected));
});

test("Dates with Metadata for April of 2018", () => {
  const expected = [
    { date: 1, iso: "2018-04-01", type: "current" },
    { date: 2, iso: "2018-04-02", type: "current" },
    { date: 3, iso: "2018-04-03", type: "current" },
    { date: 4, iso: "2018-04-04", type: "current" },
    { date: 5, iso: "2018-04-05", type: "current" },
    { date: 6, iso: "2018-04-06", type: "current" },
    { date: 7, iso: "2018-04-07", type: "current" },
    { date: 8, iso: "2018-04-08", type: "current" },
    { date: 9, iso: "2018-04-09", type: "current" },
    { date: 10, iso: "2018-04-10", type: "current" },
    { date: 11, iso: "2018-04-11", type: "current" },
    { date: 12, iso: "2018-04-12", type: "current" },
    { date: 13, iso: "2018-04-13", type: "current" },
    { date: 14, iso: "2018-04-14", type: "current" },
    { date: 15, iso: "2018-04-15", type: "current" },
    { date: 16, iso: "2018-04-16", type: "current" },
    { date: 17, iso: "2018-04-17", type: "current" },
    { date: 18, iso: "2018-04-18", type: "current" },
    { date: 19, iso: "2018-04-19", type: "current" },
    { date: 20, iso: "2018-04-20", type: "current" },
    { date: 21, iso: "2018-04-21", type: "current" },
    { date: 22, iso: "2018-04-22", type: "current" },
    { date: 23, iso: "2018-04-23", type: "current" },
    { date: 24, iso: "2018-04-24", type: "current" },
    { date: 25, iso: "2018-04-25", type: "current" },
    { date: 26, iso: "2018-04-26", type: "current" },
    { date: 27, iso: "2018-04-27", type: "current" },
    { date: 28, iso: "2018-04-28", type: "current" },
    { date: 29, iso: "2018-04-29", type: "current" },
    { date: 30, iso: "2018-04-30", type: "current" },
    { date: 1, iso: "2018-05-01", type: "next" },
    { date: 2, iso: "2018-05-02", type: "next" },
    { date: 3, iso: "2018-05-03", type: "next" },
    { date: 4, iso: "2018-05-04", type: "next" },
    { date: 5, iso: "2018-05-05", type: "next" },
    { date: 6, iso: "2018-05-06", type: "next" },
    { date: 7, iso: "2018-05-07", type: "next" },
    { date: 8, iso: "2018-05-08", type: "next" },
    { date: 9, iso: "2018-05-09", type: "next" },
    { date: 10, iso: "2018-05-10", type: "next" },
    { date: 11, iso: "2018-05-11", type: "next" },
    { date: 12, iso: "2018-05-12", type: "next" },
  ];

  return sut
    .getDates(april2018)
    .then((actual) => expect(actual).toEqual(expected));
});

test("Dates with Metadata for May of 2018", () => {
  const expected = [
    { date: 29, iso: "2018-04-29", type: "previous" },
    { date: 30, iso: "2018-04-30", type: "previous" },
    { date: 1, iso: "2018-05-01", type: "current" },
    { date: 2, iso: "2018-05-02", type: "current" },
    { date: 3, iso: "2018-05-03", type: "current" },
    { date: 4, iso: "2018-05-04", type: "current" },
    { date: 5, iso: "2018-05-05", type: "current" },
    { date: 6, iso: "2018-05-06", type: "current" },
    { date: 7, iso: "2018-05-07", type: "current" },
    { date: 8, iso: "2018-05-08", type: "current" },
    { date: 9, iso: "2018-05-09", type: "current" },
    { date: 10, iso: "2018-05-10", type: "current" },
    { date: 11, iso: "2018-05-11", type: "current" },
    { date: 12, iso: "2018-05-12", type: "current" },
    { date: 13, iso: "2018-05-13", type: "current" },
    { date: 14, iso: "2018-05-14", type: "current" },
    { date: 15, iso: "2018-05-15", type: "current" },
    { date: 16, iso: "2018-05-16", type: "current" },
    { date: 17, iso: "2018-05-17", type: "current" },
    { date: 18, iso: "2018-05-18", type: "current" },
    { date: 19, iso: "2018-05-19", type: "current" },
    { date: 20, iso: "2018-05-20", type: "current" },
    { date: 21, iso: "2018-05-21", type: "current" },
    { date: 22, iso: "2018-05-22", type: "current" },
    { date: 23, iso: "2018-05-23", type: "current" },
    { date: 24, iso: "2018-05-24", type: "current" },
    { date: 25, iso: "2018-05-25", type: "current" },
    { date: 26, iso: "2018-05-26", type: "current" },
    { date: 27, iso: "2018-05-27", type: "current" },
    { date: 28, iso: "2018-05-28", type: "current" },
    { date: 29, iso: "2018-05-29", type: "current" },
    { date: 30, iso: "2018-05-30", type: "current" },
    { date: 31, iso: "2018-05-31", type: "current" },
    { date: 1, iso: "2018-06-01", type: "next" },
    { date: 2, iso: "2018-06-02", type: "next" },
    { date: 3, iso: "2018-06-03", type: "next" },
    { date: 4, iso: "2018-06-04", type: "next" },
    { date: 5, iso: "2018-06-05", type: "next" },
    { date: 6, iso: "2018-06-06", type: "next" },
    { date: 7, iso: "2018-06-07", type: "next" },
    { date: 8, iso: "2018-06-08", type: "next" },
    { date: 9, iso: "2018-06-09", type: "next" },
  ];

  return sut
    .getDates(may2018)
    .then((actual) => expect(actual).toEqual(expected));
});

test("Date Matrix with Metadata for April of 2018", () => {
  const expected = [
    [
      { date: 1, iso: "2018-04-01", type: "current" },
      { date: 2, iso: "2018-04-02", type: "current" },
      { date: 3, iso: "2018-04-03", type: "current" },
      { date: 4, iso: "2018-04-04", type: "current" },
      { date: 5, iso: "2018-04-05", type: "current" },
      { date: 6, iso: "2018-04-06", type: "current" },
      { date: 7, iso: "2018-04-07", type: "current" },
    ],
    [
      { date: 8, iso: "2018-04-08", type: "current" },
      { date: 9, iso: "2018-04-09", type: "current" },
      { date: 10, iso: "2018-04-10", type: "current" },
      { date: 11, iso: "2018-04-11", type: "current" },
      { date: 12, iso: "2018-04-12", type: "current" },
      { date: 13, iso: "2018-04-13", type: "current" },
      { date: 14, iso: "2018-04-14", type: "current" },
    ],
    [
      { date: 15, iso: "2018-04-15", type: "current" },
      { date: 16, iso: "2018-04-16", type: "current" },
      { date: 17, iso: "2018-04-17", type: "current" },
      { date: 18, iso: "2018-04-18", type: "current" },
      { date: 19, iso: "2018-04-19", type: "current" },
      { date: 20, iso: "2018-04-20", type: "current" },
      { date: 21, iso: "2018-04-21", type: "current" },
    ],
    [
      { date: 22, iso: "2018-04-22", type: "current" },
      { date: 23, iso: "2018-04-23", type: "current" },
      { date: 24, iso: "2018-04-24", type: "current" },
      { date: 25, iso: "2018-04-25", type: "current" },
      { date: 26, iso: "2018-04-26", type: "current" },
      { date: 27, iso: "2018-04-27", type: "current" },
      { date: 28, iso: "2018-04-28", type: "current" },
    ],
    [
      { date: 29, iso: "2018-04-29", type: "current" },
      { date: 30, iso: "2018-04-30", type: "current" },
      { date: 1, iso: "2018-05-01", type: "next" },
      { date: 2, iso: "2018-05-02", type: "next" },
      { date: 3, iso: "2018-05-03", type: "next" },
      { date: 4, iso: "2018-05-04", type: "next" },
      { date: 5, iso: "2018-05-05", type: "next" },
    ],
    [
      { date: 6, iso: "2018-05-06", type: "next" },
      { date: 7, iso: "2018-05-07", type: "next" },
      { date: 8, iso: "2018-05-08", type: "next" },
      { date: 9, iso: "2018-05-09", type: "next" },
      { date: 10, iso: "2018-05-10", type: "next" },
      { date: 11, iso: "2018-05-11", type: "next" },
      { date: 12, iso: "2018-05-12", type: "next" },
    ],
  ];

  return sut
    .getMatrix(april2018)
    .then((actual) => expect(actual).toEqual(expected));
});

test("Date Matrix with Metadata for May of 2018", () => {
  const expected = [
    [
      { date: 29, iso: "2018-04-29", type: "previous" },
      { date: 30, iso: "2018-04-30", type: "previous" },
      { date: 1, iso: "2018-05-01", type: "current" },
      { date: 2, iso: "2018-05-02", type: "current" },
      { date: 3, iso: "2018-05-03", type: "current" },
      { date: 4, iso: "2018-05-04", type: "current" },
      { date: 5, iso: "2018-05-05", type: "current" },
    ],
    [
      { date: 6, iso: "2018-05-06", type: "current" },
      { date: 7, iso: "2018-05-07", type: "current" },
      { date: 8, iso: "2018-05-08", type: "current" },
      { date: 9, iso: "2018-05-09", type: "current" },
      { date: 10, iso: "2018-05-10", type: "current" },
      { date: 11, iso: "2018-05-11", type: "current" },
      { date: 12, iso: "2018-05-12", type: "current" },
    ],
    [
      { date: 13, iso: "2018-05-13", type: "current" },
      { date: 14, iso: "2018-05-14", type: "current" },
      { date: 15, iso: "2018-05-15", type: "current" },
      { date: 16, iso: "2018-05-16", type: "current" },
      { date: 17, iso: "2018-05-17", type: "current" },
      { date: 18, iso: "2018-05-18", type: "current" },
      { date: 19, iso: "2018-05-19", type: "current" },
    ],
    [
      { date: 20, iso: "2018-05-20", type: "current" },
      { date: 21, iso: "2018-05-21", type: "current" },
      { date: 22, iso: "2018-05-22", type: "current" },
      { date: 23, iso: "2018-05-23", type: "current" },
      { date: 24, iso: "2018-05-24", type: "current" },
      { date: 25, iso: "2018-05-25", type: "current" },
      { date: 26, iso: "2018-05-26", type: "current" },
    ],
    [
      { date: 27, iso: "2018-05-27", type: "current" },
      { date: 28, iso: "2018-05-28", type: "current" },
      { date: 29, iso: "2018-05-29", type: "current" },
      { date: 30, iso: "2018-05-30", type: "current" },
      { date: 31, iso: "2018-05-31", type: "current" },
      { date: 1, iso: "2018-06-01", type: "next" },
      { date: 2, iso: "2018-06-02", type: "next" },
    ],
    [
      { date: 3, iso: "2018-06-03", type: "next" },
      { date: 4, iso: "2018-06-04", type: "next" },
      { date: 5, iso: "2018-06-05", type: "next" },
      { date: 6, iso: "2018-06-06", type: "next" },
      { date: 7, iso: "2018-06-07", type: "next" },
      { date: 8, iso: "2018-06-08", type: "next" },
      { date: 9, iso: "2018-06-09", type: "next" },
    ],
  ];

  return sut
    .getMatrix(may2018)
    .then((actual) => expect(actual).toEqual(expected));
});

test("IST Timezone - Date Matrix with Metadata for May of 2019", () => {
  const expected = [
    [
      { date: 28, iso: "2019-04-28", type: "previous" },
      { date: 29, iso: "2019-04-29", type: "previous" },
      { date: 30, iso: "2019-04-30", type: "previous" },
      { date: 1, iso: "2019-05-01", type: "current" },
      { date: 2, iso: "2019-05-02", type: "current" },
      { date: 3, iso: "2019-05-03", type: "current" },
      { date: 4, iso: "2019-05-04", type: "current" },
    ],
    [
      { date: 5, iso: "2019-05-05", type: "current" },
      { date: 6, iso: "2019-05-06", type: "current" },
      { date: 7, iso: "2019-05-07", type: "current" },
      { date: 8, iso: "2019-05-08", type: "current" },
      { date: 9, iso: "2019-05-09", type: "current" },
      { date: 10, iso: "2019-05-10", type: "current" },
      { date: 11, iso: "2019-05-11", type: "current" },
    ],
    [
      { date: 12, iso: "2019-05-12", type: "current" },
      { date: 13, iso: "2019-05-13", type: "current" },
      { date: 14, iso: "2019-05-14", type: "current" },
      { date: 15, iso: "2019-05-15", type: "current" },
      { date: 16, iso: "2019-05-16", type: "current" },
      { date: 17, iso: "2019-05-17", type: "current" },
      { date: 18, iso: "2019-05-18", type: "current" },
    ],
    [
      { date: 19, iso: "2019-05-19", type: "current" },
      { date: 20, iso: "2019-05-20", type: "current" },
      { date: 21, iso: "2019-05-21", type: "current" },
      { date: 22, iso: "2019-05-22", type: "current" },
      { date: 23, iso: "2019-05-23", type: "current" },
      { date: 24, iso: "2019-05-24", type: "current" },
      { date: 25, iso: "2019-05-25", type: "current" },
    ],
    [
      { date: 26, iso: "2019-05-26", type: "current" },
      { date: 27, iso: "2019-05-27", type: "current" },
      { date: 28, iso: "2019-05-28", type: "current" },
      { date: 29, iso: "2019-05-29", type: "current" },
      { date: 30, iso: "2019-05-30", type: "current" },
      { date: 31, iso: "2019-05-31", type: "current" },
      { date: 1, iso: "2019-06-01", type: "next" },
    ],
    [
      { date: 2, iso: "2019-06-02", type: "next" },
      { date: 3, iso: "2019-06-03", type: "next" },
      { date: 4, iso: "2019-06-04", type: "next" },
      { date: 5, iso: "2019-06-05", type: "next" },
      { date: 6, iso: "2019-06-06", type: "next" },
      { date: 7, iso: "2019-06-07", type: "next" },
      { date: 8, iso: "2019-06-08", type: "next" },
    ],
  ];

  const may2019 = new Date(2019, 4);
  return sut
    .getMatrix(may2019)
    .then((actual) => expect(actual).toEqual(expected));
});

describe("date validation, range guards, and edge cases", () => {
  const methods = ["getDates", "getMatrix"] as const;

  const invalidInputs: Array<[string, unknown]> = [
    ["number", 1],
    ["string", "2018-05-01"],
    ["null", null],
    ["undefined", undefined],
    ["plain object", {}],
    ["array", []],
    ["invalid Date string", new Date("invalid")],
    ["NaN Date", new Date(Number.NaN)],
  ];

  const outOfRangeDates: Array<[string, Date]> = [
    ["year 0", makeDate(0, 11, 31)],
    ["negative year", makeDate(-100, 0, 1)],
    ["JS min Date", new Date(-8640000000000000)],
    ["year 10000", makeDate(10000, 0, 1)],
    ["JS max Date", new Date(8640000000000000)],
  ];

  describe.each(methods)("%s", (method) => {
    test.each(invalidInputs)(
      "rejects %s with TypeError('Invalid date was passed')",
      async (_label, input) => {
        const rejection = sut[method](input as Date);
        await expect(rejection).rejects.toThrow(TypeError);
        await expect(rejection).rejects.toThrow("Invalid date was passed");
      },
    );

    test.each(outOfRangeDates)(
      "rejects %s with RangeError",
      async (_label, input) => {
        const rejection = sut[method](input);
        await expect(rejection).rejects.toThrow(RangeError);
        await expect(rejection).rejects.toThrow(
          "Date is out of range: It should be between 0001-01-01 and 9999-12-31",
        );
      },
    );

    const getFlatDates = async (input: Date) => {
      const result = await sut[method](input);
      if (method === "getMatrix") {
        const matrix = result as Awaited<
          ReturnType<CalendarDates["getMatrix"]>
        >;
        expect(matrix).toHaveLength(6);
        matrix.forEach((row) => expect(row).toHaveLength(7));
        return matrix.flat();
      }
      return result as Awaited<ReturnType<CalendarDates["getDates"]>>;
    };

    test("handles new Date(0, 0, 2) (year 1900)", async () => {
      const dates = await getFlatDates(new Date(0, 0, 2));
      const current = dates.filter((entry) => entry.type === "current");
      expect(dates).toHaveLength(42);
      expect(current).toHaveLength(31);
      expect(current[0]?.iso).toBe("1900-01-01");
      expect(current[30]?.iso).toBe("1900-01-31");
    });

    test("pads year 50 across previous, current, and next months without 1900-year shift", async () => {
      const year50 = makeDate(50, 0, 15);
      const dates = await getFlatDates(year50);
      const previous = dates.filter((entry) => entry.type === "previous");
      const current = dates.filter((entry) => entry.type === "current");
      const next = dates.filter((entry) => entry.type === "next");

      expect(dates).toHaveLength(42);
      expect(current).toHaveLength(31);
      expect(current[0]?.iso).toBe("0050-01-01");
      expect(current[30]?.iso).toBe("0050-01-31");
      previous.forEach((entry) => expect(entry.iso).toMatch(/^0049-12-/));
      next.forEach((entry) => expect(entry.iso).toMatch(/^0050-02-/));
    });

    test("handles minimum valid year 1 boundary", async () => {
      const year1 = makeDate(1, 0, 15);
      const dates = await getFlatDates(year1);
      const previous = dates.filter((entry) => entry.type === "previous");
      const current = dates.filter((entry) => entry.type === "current");

      expect(dates).toHaveLength(42);
      expect(current[0]?.iso).toBe("0001-01-01");
      expect(current[30]?.iso).toBe("0001-01-31");
      previous.forEach((entry) => expect(entry.iso).toMatch(/^0000-12-/));
    });

    test("handles maximum valid year 9999 boundary", async () => {
      const year9999 = new Date(9999, 11, 15);
      const dates = await getFlatDates(year9999);
      const current = dates.filter((entry) => entry.type === "current");
      const next = dates.filter((entry) => entry.type === "next");

      expect(dates).toHaveLength(42);
      expect(current[0]?.iso).toBe("9999-12-01");
      expect(current[30]?.iso).toBe("9999-12-31");
      next.forEach((entry) => expect(entry.iso).toMatch(/^10000-01-/));
    });

    test("does not mutate the caller's Date input", async () => {
      const input = new Date(2018, 4, 15);
      const originalTime = input.getTime();
      await sut[method](input);
      expect(input.getTime()).toBe(originalTime);
    });

    test("accepts cross-realm Date instances", async () => {
      const crossRealmDate = vm.runInNewContext(
        "new Date(2018, 4, 15)",
      ) as Date;
      const expected = await sut[method](new Date(2018, 4, 15));
      await expect(sut[method](crossRealmDate)).resolves.toEqual(expected);
    });
  });
});
