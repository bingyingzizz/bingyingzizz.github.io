# imp.inverse-function · implication · draft translation

**Step four: uniqueness (local injectivity).** If $f(x_1) = f(x_2) = y$ and $\|x_i\| \le r$, then $\Phi(x_1) - \Phi(x_2) = (x_1 - x_2) - (f(x_1) - f(x_2)) = x_1 - x_2$. Taking norms gives $\|x_1 - x_2\| \le \frac{1}{2}\|x_1 - x_2\|$, hence $x_1 = x_2$.
If $\|y\|<r/2$, the fixed point satisfies $\|x\|\le\|y\|+\|x\|/2<r/2+\|x\|/2$, hence $\|x\|<r$. Put $V := B(0, r) \cap f^{-1}(B(0, r/2))$ and $W := B(0, r/2)$. Then $f|_V : V \to W$ is a bijection.
(By defining $V$ as the intersection of an open ball and an open preimage, both $V$ and $W$ are open.)

> continued in proofs/imp.inverse-function.en.6.md
