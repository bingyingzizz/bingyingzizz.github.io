# imp.lebesgue-rn · implication · draft translation

**II. Extend to $\sigma$-finite positive measures $\nu, \mu$.** Take $X = \bigsqcup_j B_j$ with $B_j \in \mathcal{M}$ **pairwise disjoint** and $\mu(B_j), \nu(B_j) < \infty$ (from the $\sigma$-finite cover $\{A_j\}$ define $B_j := A_j \setminus \bigcup_{i<j} A_i$; intersect the respective $\sigma$-finite covers of $\mu, \nu$ to get a common cover). Put $\mu_j(E) := \mu(E \cap B_j)$ and $\nu_j(E) := \nu(E \cap B_j)$. Apply I to each pair $(\mu_j, \nu_j)$: $\nu_j = \lambda_j + f_j\,d\mu_j$ and $\lambda_j \perp \mu_j$. Choose $f_j = 0$ on $B_j^c$, with $\lambda_j(B_j^c) = 0$ ($\nu_j$ and $\mu_j$ are on $B_j$). Put

$$\lambda:=\sum_j\lambda_j,\qquad f:=\sum_j f_j.$$

> continued in proofs/imp.lebesgue-rn.en.7.md
