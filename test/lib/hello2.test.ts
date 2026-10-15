import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { Hello2 } from "../../src/lib/hello2.ts";

describe("Hello2", () => {
	let hello2: Hello2;

	beforeEach(() => {
		hello2 = new Hello2("world");
	});

	it("should return the correct greeting", () => {
		const result = hello2.hello();
		assert.equal(result, "hello, world");
	});
});
