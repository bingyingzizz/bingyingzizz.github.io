# Cauchy condensation test　`thm.cauchy-condensation`
English entry · root `../`
[in graph](../#n=thm.cauchy-condensation)　·　[Chinese page (authoritative)](./thm.cauchy-condensation.md)

## Notes · **reviewed**
For $2^k\le n<2^{k+1}$, the nonincreasing property gives $a_{2^{k+1}}\le a_n\le a_{2^k}$. The lower bound comes from the first term of the next block. The smallest term of the current block is $a_{2^{k+1}-1}$.

For example, grouping $\sum_{n=2}^\infty 1/(n\ln n)$ starting at $n=2$ gives the condensed series $\sum_{k=1}^\infty 2^k/(2^k\ln 2^k)=(1/\ln2)\sum_{k=1}^\infty1/k$, so the original series diverges.

## Incoming relations and proofs

- [dep.series-to-cauchy-condensation](../proofs/dep.series-to-cauchy-condensation.en.md) · definition (reviewed)

> continued in nodes/thm.cauchy-condensation.en.3.md
