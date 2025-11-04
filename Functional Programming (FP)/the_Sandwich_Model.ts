/**
 * /C:/Users/oamma/OneDrive/Desktop/web3/web 3 exam/Functional Programming (FP)/the_Sandwich_Model.ts
 *
 * Sandwich Model for "pure" functions:
 * - "Bread" layers handle side-effects (logging, timing, caching, error handling).
 * - "Filling" (core) remains pure: deterministic, no side-effects, easy to test.
 *
 * This file demonstrates a small, type-safe sandwich builder for wrapping pure functions.
 */

type PureFn<I, O> = (input: I) => O
type Bread<I, O> = (fn: PureFn<I, O>) => PureFn<I, O>

/**
 * Compose breads left-to-right: sandwich(core, breadA, breadB) => breadB(breadA(core))
 * This lets you list layers as they are stacked (top-to-bottom).
 */
export function sandwich<I, O>(core: PureFn<I, O>, ...breads: Bread<I, O>[]): PureFn<I, O> {
    return breads.reduce((wrapped, bread) => bread(wrapped), core)
}

/* ---------------------------
     Example pure functions (fillings)
     --------------------------- */

/** Pure: compute sum of numbers */
export const sum: PureFn<number[], number> = (nums) => nums.reduce((a, b) => a + b, 0)

/** Pure: compute total with tax rate (deterministic) */
export const totalWithTax =
    (taxRate: number): PureFn<number[], number> =>
    (prices) =>
        Math.round((prices.reduce((a, b) => a + b, 0) * (1 + taxRate)) * 100) / 100

/* ---------------------------
     Example breads (edges / side-effects)
     --------------------------- */

/** Logging bread: logs input and output */
export function loggingBread<I, O>(label = "fn"): Bread<I, O> {
    return (fn) => (input) => {
        console.log(`[${label}] input:`, input)
        const out = fn(input)
        console.log(`[${label}] output:`, out)
        return out
    }
}

/** Timing bread: measures execution time (ms) */
export function timingBread<I, O>(label = "fn"): Bread<I, O> {
    return (fn) => (input) => {
        const start = performance.now()
        const out = fn(input)
        const end = performance.now()
        console.log(`[${label}] took ${(end - start).toFixed(3)}ms`)
        return out
    }
}

/** Error handling bread: catches exceptions and returns a fallback (pure fallback) */
export function errorHandlingBread<I, O>(fallback: O): Bread<I, O> {
    return (fn) => (input) => {
        try {
            return fn(input)
        } catch (err) {
            console.error("[errorHandling] caught error:", err)
            return fallback
        }
    }
}

/** Memoization bread: caches results for identical inputs using JSON.stringify (stateful bread) */
export function memoizeBread<I, O>(): Bread<I, O> {
    const cache = new Map<string, O>()
    return (fn) => (input) => {
        const key = JSON.stringify(input)
        if (cache.has(key)) return cache.get(key)! // side-effect: reading cache
        const out = fn(input)
        cache.set(key, out)
        return out
    }
}

/* ---------------------------
     Usage examples
     --------------------------- */

if (require.main === module) {
    // Example 1: simple sandwich with logging and timing around a pure sum
    const decoratedSum = sandwich(sum, loggingBread("sum"), timingBread("sum"))
    console.log("decoratedSum result:", decoratedSum([1, 2, 3, 4, 5]))
    // Output will show logs and timing but sum remains pure and deterministic

    // Example 2: total with tax, wrapped with memoization and error handling
    const computeTotalWithTax = totalWithTax(0.0875) // pure function generator
    const decoratedTotal = sandwich(
        computeTotalWithTax,
        memoizeBread(),
        loggingBread("total"),
        errorHandlingBread<number[], number>(0)
    )

    console.log("decoratedTotal #1:", decoratedTotal([10.0, 5.5, 3.25]))
    console.log("decoratedTotal #2 (cached):", decoratedTotal([10.0, 5.5, 3.25]))

    // Example 3: demonstrate that the core stays pure by calling it directly
    console.log("pure total direct:", computeTotalWithTax([10.0, 5.5, 3.25]))
}

/* ---------------------------
     Notes
     - Keep the "filling" functions pure: no I/O, no mutation, deterministic.
     - Put all side-effects into "breads" so the inner logic is testable and composable.
     - Breads may be stateful (memoize) or stateless (logging); they're the explicit impurity edges.
     --------------------------- */