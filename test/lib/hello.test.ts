import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { hello } from "../../src/lib/hello";

describe("hello", () => {
	it("should return 'hello'", () => {
		const result = hello();
		assert.equal(result, "hello");
	});
});
