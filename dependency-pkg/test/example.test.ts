import { describe, expect, test } from "vitest";
import { exampleFn } from "../src";

describe("exampleFn", () => {
  test("should return true", () => {
    expect(exampleFn()).toBe(true);
  });
});
