# imp.legendre-factorial · implication · draft translation

For $m=0$, the definition of factorial gives $0!=1$, so both sides are zero. Suppose $m\ge1$. For a positive integer $j$, the valuation $\operatorname{ord}_p(j)$ counts the solutions to $p^k\mid j$ in positive integers $k$. By the definition of factorial $m!=\prod_{j=1}^m j$ and the product formula in `lem.valuation-laws`,
$$\operatorname{ord}_p(m!)=\sum_{j=1}^m\operatorname{ord}_p(j)=\sum_{j=1}^m\sum_{\substack{k\ge1\\p^k\mid j}}1.$$
Only finitely many terms are nonzero, so we may sum over $j$ first. For fixed $k$, among $1,\ldots,m$ the number of multiples of $p^k$ is exactly $\lfloor m/p^k\rfloor$. This proves the formula.

[Chinese original](./imp.legendre-factorial.md)
