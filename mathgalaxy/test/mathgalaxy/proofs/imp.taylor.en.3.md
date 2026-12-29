# imp.taylor · implication · draft translation

Take $\xi=t_{n+1}$, which lies strictly between $x_0$ and $x$. Since $P$ has degree at most $n$, we have $0=f^{(n+1)}(\xi)-(n+1)!M$. Substituting the expression for $M$ gives the formula. ∎

**Conclusion.**

Let $a<b$ and let $n\ge0$ be an integer. Suppose the real-valued function $f$ has continuous derivatives on $[a, b]$ through order $n$ (one-sided at the endpoints) and is differentiable on $(a, b)$ through order $n+1$. Fix $x_0 \in [a, b]$. For every $x \in [a, b]$ with $x \ne x_0$, strictly between $x_0$ and $x$ there is a point $\xi$ such that

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + \frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x - x_0)^{n+1}$$

> continued in proofs/imp.taylor.en.4.md
