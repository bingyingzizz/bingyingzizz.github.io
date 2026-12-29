# A set with $n$ elements has $2^n$ subsets　`cor.finite-power-set-count`
English entry · root `../`
[in graph](../#n=cor.finite-power-set-count)　·　[Chinese page (authoritative)](./cor.finite-power-set-count.md)

## Statement · **draft**
Let $n$ be a natural number, and let the set $X$ have exactly $n$ elements, meaning that $X$ and $n=\{0,\ldots,n-1\}$ are equinumerous. Then both the set $\{0,1\}^X$ of all maps $X\to\{0,1\}$ and the power set $\mathcal P(X)$ have exactly $2^n$ elements. Here $2^n$ is recursively determined by
$$2^0=1,\qquad 2^{n+1}=2^n+2^n$$

## Notes · **draft**
For instance, the four subsets of $\{0,1\}$ are $\emptyset$, $\{0\}$, $\{1\}$, and $\{0,1\}$.

For any set $X$, $X$ is not equinumerous with $\mathcal P(X)$; see `thm.cantor`.

> continued in nodes/cor.finite-power-set-count.en.3.md
