# imp.rl1-not-analytic · implication · draft translation

**Ruling out linear sections.** Suppose there were a condensed linear section $x\mapsto(g(x),x)$. By the boundedness above, there exists $K$ such that $\|g(x)\|\le K$ holds for $x\in B_1$. Fix a block, and write $m=|I_j|$ and $a=m^{-1}\sum_{i\in I_j}\delta_{s_i}$. On the span of these point masses the correction terms have stabilized at block $j$, so $g-F_j$ is linear on this span. Moreover $F_j(\delta_{s_i})=0$, and hence
$$g(a)-\frac1m\sum_{i\in I_j}g(\delta_{s_i})
=F_j(a)=-\frac{\log m}{j}\,a.$$
The norm of the left side is at most $2K$, while that on the right is at least $j$, a contradiction. Applying the long exact derived Hom sequence in the abelian category of underlying condensed modules, th

> continued in proofs/imp.rl1-not-analytic.en.13.md
