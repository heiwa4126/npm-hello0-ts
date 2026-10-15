import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { hello, Hello2 } from "../src/index.ts";

describe("hello", () => {
	it("should return 'hello'", () => {
		const result = hello();
		assert.equal(result, "hello");
	});
});

describe("Hello2", () => {
	let hello2: Hello2;

	beforeEach(() => {
		hello2 = new Hello2("Dolly");
	});

	it("should return the correct greeting", () => {
		const result = hello2.hello();
		assert.equal(result, "hello, Dolly");
	});
});
