# Taylor's formula　`thm.taylor`
English entry · root `../`
[in graph](../#n=thm.taylor)　·　[Chinese page (authoritative)](./thm.taylor.md)

## Statement · **draft**
Let $a<b$ and let $n\ge0$ be an integer. Suppose the real-valued function $f$ has continuous derivatives on $[a, b]$ through order $n$ (one-sided at the endpoints) and is differentiable on $(a, b)$ through order $n+1$. Fix $x_0 \in [a, b]$. For every $x \in [a, b]$ with $x \ne x_0$, strictly between $x_0$ and $x$ there is a point $\xi$ such that

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + \frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x - x_0)^{n+1}$$

The second term on the right is the **Lagrange remainder**.

> continued in nodes/thm.taylor.en.4.md
