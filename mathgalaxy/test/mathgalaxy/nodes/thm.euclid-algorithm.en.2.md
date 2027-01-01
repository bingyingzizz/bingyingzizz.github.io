# Euclidean algorithm　`thm.euclid-algorithm`
English entry · root `../`
[in graph](../#n=thm.euclid-algorithm)　·　[Chinese page (authoritative)](./thm.euclid-algorithm.md)

The remainders decrease strictly, so there is an $n$ with $r_{n+1} = 0$; then $r_{n} = \gcd(a, b)$, and this $r_{n}$ can be written as $u a + v b$ with $u, v \in \mathbb{Z}$: back-substitute the remainders step by step.

## Notes · **reviewed**
The algorithm establishes the existence of the maximum in `def.gcd` and supplies the coefficients in `thm.bezout` simultaneously. Whenever the corresponding remainders still exist after two steps, $r_{i+2}<r_i/2$. When $r_{i+1}\le r_i/2$, use strict decrease; otherwise the next quotient is $1$, with remainder $r_i-r_{i+1}<r_i/2$.

## Incoming relations and proofs

> continued in nodes/thm.euclid-algorithm.en.3.md
