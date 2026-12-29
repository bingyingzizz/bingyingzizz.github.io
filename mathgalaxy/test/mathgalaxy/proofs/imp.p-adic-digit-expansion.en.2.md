# imp.p-adic-digit-expansion · implication · draft translation

**Existence.** First assume $x\in\mathbb Z_p$. By the quotient isomorphism for $n=1$ and division with remainder for integers, there is a unique digit $a_0\in\{0,\ldots,p-1\}$ such that $x-a_0\in p\mathbb Z_p$. Let $x_1=(x-a_0)/p\in\mathbb Z_p$ and repeat: $x_{j+1}=(x_j-a_j)/p$, where $x_0=x$. Thus
$$x=\sum_{j=0}^{M}a_jp^j+p^{M+1}x_{M+1},\qquad |p^{M+1}x_{M+1}|_p\le p^{-M-1}.$$
Take $M=n-1$; the remainder lies in $p^n\mathbb Z_p$, and the partial sum is between zero and $(p-1)\sum_{j=0}^{n-1}p^j=p^n-1$. By the quotient isomorphism and division with remainder, it is precisely the unique representative in this range.

> continued in proofs/imp.p-adic-digit-expansion.en.3.md
