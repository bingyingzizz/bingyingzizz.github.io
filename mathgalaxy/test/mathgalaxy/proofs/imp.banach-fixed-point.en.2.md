# imp.banach-fixed-point · implication · reviewed translation

**Step 2. Convergence by completeness.** Completeness of $X$ $\implies$ existence of $x^{\ast}$ with $x_k \to x^{\ast}$.

**Step 3. The limit $x^{\ast}$ is a fixed point.** The contraction $T$ is Lipschitz and hence continuous, so

$$T x^{\ast} = T\bigl(\lim_k x_k\bigr) = \lim_k T x_k = \lim_k x_{k+1} = x^{\ast}$$

**Step 4. Uniqueness.** If $Tx = x$ and $Ty = y$, then $d(x, y) = d(Tx, Ty) \le q\, d(x, y)$. Thus $(1 - q) d(x, y) \le 0$ and since $1 - q > 0$ we obtain $d(x, y) = 0$, that is, $x = y$.

> continued in proofs/imp.banach-fixed-point.en.3.md
