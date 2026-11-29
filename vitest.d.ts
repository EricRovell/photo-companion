import "vitest";

declare module "vitest" {
	interface Matchers<R> {
		toHaveDifference: (expected: number, precision: number) => R;
	}
}
