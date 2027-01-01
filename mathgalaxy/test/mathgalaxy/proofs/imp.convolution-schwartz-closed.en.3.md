# imp.convolution-schwartz-closed · implication · reviewed translation

**Decay.** For $k\ge0$, we have $|x|^k\le(|x-s|+|s|)^k\le2^k(|x-s|^k+|s|^k)$. The absolute value inequality for integrals therefore gives
$$|x|^k|(f^{(n)}*g)(x)|\le2^k\Bigl(\int|x-s|^k|f^{(n)}(x-s)||g(s)|ds+\int|f^{(n)}(x-s)||s|^k|g(s)|ds\Bigr)\le2^k\Bigl(p_{n,k}(f)\|g\|_1+\|f^{(n)}\|_\infty\!\int|s|^k|g(s)|ds\Bigr),$$
The right-hand side is finite and does not depend on $x$, by `lem.schwartz-integrable-bounded`. Thus $\sup_x|x|^k|(f*g)^{(n)}(x)|<\infty$ and $f*g\in\mathcal S$. ∎

[Chinese original](./imp.convolution-schwartz-closed.md)
