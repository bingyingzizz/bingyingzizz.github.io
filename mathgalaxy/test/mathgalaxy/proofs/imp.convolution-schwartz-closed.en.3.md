# imp.convolution-schwartz-closed · implication · draft translation

**Decay.** For $k\ge0$, $|x|^k\le(|x-s|+|s|)^k\le2^k(|x-s|^k+|s|^k)$. By the absolute-value inequality for integrals,
$$|x|^k|(f^{(n)}*g)(x)|\le2^k\Bigl(\int|x-s|^k|f^{(n)}(x-s)||g(s)|ds+\int|f^{(n)}(x-s)||s|^k|g(s)|ds\Bigr)\le2^k\Bigl(p_{n,k}(f)\|g\|_1+\|f^{(n)}\|_\infty\!\int|s|^k|g(s)|ds\Bigr),$$
The right side is finite and independent of $x$ (`lem.schwartz-integrable-bounded`). Hence $\sup_x|x|^k|(f*g)^{(n)}(x)|<\infty$, $f*g\in\mathcal S$. ∎

[Chinese original](./imp.convolution-schwartz-closed.md)
