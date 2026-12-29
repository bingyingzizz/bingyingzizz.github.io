# imp.archimedean-prime-field · implication · draft translation

Suppose the image of every positive integer in $F$ has absolute value at most $1$. Then every coefficient in the binomial expansion from `thm.binomial` has this bound; hence for any positive integer $M$,
$$|x+y|^M\le(M+1)\max(|x|,|y|)^M.$$
By multiplicativity and monotonicity of nonnegative roots in `thm.nth-root`, take the $M$-th root of both sides. For each $u>1$, binomial expansion gives $u^M\ge\binom M2(u-1)^2$; therefore, if a real sequence $A_M$ satisfies $1\le A_M=O(M)$, then eventually $1\le A_M^{1/M}<u$. This holds for every $u>1$, so $A_M^{1/M}\to1$. Taking $A_M=M+1$ and letting $M\to\infty$ gives the strong triangle inequality. By `def.nonarch-absolute-value`, this contradicts the Archim

> continued in proofs/imp.archimedean-prime-field.en.3.md
