# Cauchy sequences and null sequences　`def.cauchy-null`
English entry · root `../`
[in graph](../#n=def.cauchy-null)　·　[Chinese page (authoritative)](./def.cauchy-null.md)

$$\forall \varepsilon > 0,\ \exists N,\ \forall m, n \ge N : |x_m - x_n| < \varepsilon$$

We call $(x_n)$ a **null sequence** if

$$\forall \varepsilon > 0,\ \exists N,\ \forall n \ge N : |x_n| < \varepsilon$$

Two Cauchy sequences are **equivalent**, written $(x_n) \sim (y_n)$, if and only if $(x_n - y_n)$ is a null sequence.
The same real number can be approximated in many ways. For example, $(1, 1, 1, \ldots)$ and $(1.1,\ 1.01,\ 1.001,\ \ldots)$ should both represent $1$: their difference is a null sequence. Passing to equivalence classes lets us regard different approximations to the same number as one object.

> continued in nodes/def.cauchy-null.en.3.md
