# imp.abel-dirichlet · implication · draft translation

 If $b_n$ is nondecreasing and tends to zero, then $-b_n$ is nonincreasing and tends to zero. Apply the first case to $-b_n$ and negate the series by linearity.

**Abel's test.** The bounded monotone convergence theorem gives $b_n\to b\in\mathbb R$. Since $\sum a_n$ converges, its partial sums converge. The tail lies within $1$ of the limit and the finitely many initial terms are bounded as well. Apply Dirichlet's test just proved to $b_n-b$, which tends monotonically to zero, then use linearity to combine the series

$$\sum a_n b_n=\sum a_n(b_n-b)+b\sum a_n.$$

> continued in proofs/imp.abel-dirichlet.en.5.md
