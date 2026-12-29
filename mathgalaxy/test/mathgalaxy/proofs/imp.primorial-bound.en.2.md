# imp.primorial-bound · implication · draft translation

If $x=2m+1$ with $m\ge1$, consider the integer
$$\binom{2m+1}{m}=\frac{(2m+1)!}{m!\,(m+1)!}.$$
Each prime in the range $m+1<p\le2m+1$ divides the numerator but not the denominator: hence each such $p$ divides the binomial coefficient. By the fundamental theorem of arithmetic their product also divides it. Moreover, $\binom{2m+1}{m}=\binom{2m+1}{m+1}$, and both terms occur in the expansion of $(1+1)^{2m+1}$, so $\binom{2m+1}{m}\le4^m$. Applying the induction hypothesis at $m+1<x$ gives
$$\prod_{p\le2m+1}p\le4^m\prod_{p\le m+1}p<4^m\cdot4^{m+1}=4^{2m+1}.$$
This completes the induction. Taking logarithms of these positive quantities gives $\theta(x)<x\log4$.

[Chinese original](./imp.primorial-bound.md)
