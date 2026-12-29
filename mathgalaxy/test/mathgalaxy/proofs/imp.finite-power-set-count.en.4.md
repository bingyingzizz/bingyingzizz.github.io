# imp.finite-power-set-count · implication · draft translation

Assume the conclusion holds for $n$ and that $X$ has exactly $n+1$ elements. Choose a bijection $X\to n+1=n\cup\{n\}$ and let $a\in X$ correspond to $n$. Then $X'=X\setminus\{a\}$ has exactly $n$ elements. Partition $\{0,1\}^X$ into two disjoint parts according to the value $f(a)$:
$$F_i=\{f\in\{0,1\}^X:f(a)=i\}\qquad(i=0,1).$$
The restriction map $f\mapsto f|_{X'}$ gives a bijection $F_i\to\{0,1\}^{X'}$, since each map on $X'\to\{0,1\}$ extends uniquely to $a$ with value $i$ at the designated point. By the induction hypothesis, the two sets $F_0,F_1$ each have $2^n$ elements, so $\{0,1\}^X$ has exactly $2^n+2^n=2^{n+1}$ elements.

> continued in proofs/imp.finite-power-set-count.en.5.md
