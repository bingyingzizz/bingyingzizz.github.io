# Banach Fixed Point Theorem　`thm.banach-fixed-point`
English entry · root `../`
[in graph](../#n=thm.banach-fixed-point)　·　[Chinese page (authoritative)](./thm.banach-fixed-point.md)

- $T$ has a **unique** fixed point $x^{\ast} \in X$ (i.e. $Tx^{\ast} = x^{\ast}$);
- For **every** initial value $x_0 \in X$, the iterates $x_{k+1} := T x_k$ converge to $x^{\ast}$;
- There are a priori and a posteriori error estimates, the former holding for $k\ge0$ and the latter requiring $k\ge1$. Adopt the convention $q^0=1$.

$$d(x_k, x^{\ast}) \le \frac{q^{k}}{1 - q}\, d(x_0, x_1), \qquad d(x_k, x^{\ast}) \le \frac{q}{1 - q}\, d(x_k, x_{k-1})$$

> continued in nodes/thm.banach-fixed-point.en.3.md
