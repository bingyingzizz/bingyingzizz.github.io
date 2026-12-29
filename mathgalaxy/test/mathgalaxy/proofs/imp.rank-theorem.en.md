# imp.rank-theorem · implication · draft translation

thm.inverse-function + thm.chain-rule-multi + thm.mean-value-multi + thm.rank-row-col + prop.det-invertible ⇒ cor.rank-theorem

Taking $f'$ as coordinates, using constant rank to show that the remaining components depend only on $y'$, then straightening by translation

Fix $a\in U$ and let $r=\operatorname{rank}Df(a)$.

**Step one: choose pivots.** First choose $r$ independent columns. The row rank of the resulting submatrix equals its column rank, so choose $r$ independent rows of it to obtain an invertible submatrix. Reorder coordinates so that $D_{x'}f'(a)$ is invertible, where $x=(x',x'')\in\mathbb R^r\times\mathbb R^{n-r}$ and $f=(f',f'')\in\mathbb R^r\times\mathbb R^{m-r}$.

> continued in proofs/imp.rank-theorem.en.2.md
