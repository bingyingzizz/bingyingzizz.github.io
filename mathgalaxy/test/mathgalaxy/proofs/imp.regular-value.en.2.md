# imp.regular-value · implication · draft translation

**Step one: choose pivots.** The matrix $Df(x_0)$ is full rank of size $m \times n$. Its columns span the target space. Successively retain columns not in the span of the columns already selected to obtain a basis. The square matrix of these columns is invertible, so some $m \times m$ minor is nonzero. Reorder source coordinates so the minor corresponding to the **last** $m$ coordinates is nonzero (writing $x$ as $(u, v) \in \mathbb{R}^{n-m} \times \mathbb{R}^{m}$).

> continued in proofs/imp.regular-value.en.3.md
