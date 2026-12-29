# imp.taylor-peano · implication · draft translation

**Conclusion.**

Let $n\ge1$ be an integer. Suppose the real-valued function $f$ has derivatives in a neighborhood of $x_0$ through order $n-1$ and $f^{(n-1)}$ is differentiable at $x_0$. Then as $x \to x_0$,

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + o\bigl( (x - x_0)^{n} \bigr)$$

Here $o\bigl((x-x_0)^n\bigr)$ denotes a function that, when divided by $(x-x_0)^n$, tends to zero as $x\to x_0$. Thus the remainder is **infinitesimal of higher order** than $(x - x_0)^{n}$.

The highest derivative need only exist at the point of expansion. It need not exist throughout a neighborhood or be continuous.

[Chinese original](./imp.taylor-peano.md)
