# imp.runge · implication · draft translation

**Discretization.** $f(\zeta)/(\zeta-z)$ is uniformly continuous on $\Gamma\times K$ (each exposed edge is also an edge of a square not in $S$, which is disjoint from $K$, so $\Gamma\cap K=\emptyset$; both sets are compact). Subdivide $\Gamma$ and take a partition sum $R(z)=\frac1{2\pi i}\sum_j\frac{f(\zeta_j)}{\zeta_j-z}\Delta\zeta_j$ for the contour integral. By `prop.contour-sum-estimate`, the difference between the integral on each small edge and its sampled approximation is at most its length times the oscillation of the integrand on that edge, uniformly in $z\in K$. Uniform continuity lets us bound the total error, after multiplication by $1/(2\pi)$, by less than $\varepsilon/2$, hence $\sup_K|f-R|<\varepsilon/2$. $R$

> continued in proofs/imp.runge.en.6.md
