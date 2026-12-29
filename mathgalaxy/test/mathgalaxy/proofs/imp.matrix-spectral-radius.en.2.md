# imp.matrix-spectral-radius · implication · draft translation

**Lower bound.** For an invertible matrix $P$, the map $v\mapsto P^{-1}v$ sends each eigenspace of $A$ bijectively onto the corresponding eigenspace of $P^{-1}AP$ for the same eigenvalue, so the spectral radius is unchanged. Take $Av=\lambda v$, $v\ne0$, $|\lambda|=\rho(A)$. Every induced norm satisfies
$$\|A^k\|\ge\frac{\|A^kv\|}{\|v\|}=\rho(A)^k.$$
Taking $k=1$ gives the norm upper bound on the spectral radius. By equivalence of norms in finite dimensions there is a constant $c>0$ such that $N(B)\ge c\|B\|$ for every matrix. Therefore $N(A^k)^{1/k}\ge c^{1/k}\rho(A)$.

> continued in proofs/imp.matrix-spectral-radius.en.3.md
