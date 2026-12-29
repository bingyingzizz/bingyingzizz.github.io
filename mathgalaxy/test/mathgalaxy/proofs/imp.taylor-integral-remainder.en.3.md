# imp.taylor-integral-remainder · implication · draft translation

**From $n-1$ to $n$.** Suppose $n\ge1$ and $f\in C^{n+1}([a,b])$. Since differentiability implies continuity, $f$ also belongs to $C^{n}([a,b])$. By induction the expansion of order $n-1$ has remainder

$$\frac1{(n-1)!}\int_{x_0}^{x}(x-t)^{n-1}f^{(n)}(t)\,dt.$$

By the differentiation rules, the derivative of $-(x-t)^n/n$ with respect to $t$ is $(x-t)^{n-1}$. We integrate by parts using this antiderivative and $f^{(n)}$. The boundary term at $t=x$ vanishes, giving

$$\int_{x_0}^{x}(x-t)^{n-1}f^{(n)}(t)\,dt=\frac{(x-x_0)^n}{n}f^{(n)}(x_0)+\frac1n\int_{x_0}^{x}(x-t)^{n}f^{(n+1)}(t)\,dt.$$

> continued in proofs/imp.taylor-integral-remainder.en.4.md
