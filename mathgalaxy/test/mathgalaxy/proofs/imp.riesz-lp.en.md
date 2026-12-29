# imp.riesz-lp · implication · draft translation

thm.riesz-sigma-finite + prop.duality-isometry + prop.finite-integral-consequences + prop.integral-zero-iff ⇒ thm.riesz-representation-lp

Taking the supremum of norms of representing densities on sigma-finite subsets

Fix $\Phi\in(L^p)^*$, where $1<p<\infty$, hence $q<\infty$. For each sigma-finite subset $E \subseteq X$, restrict the functional to functions extended by zero outside $E$. By `thm.riesz-sigma-finite`, there is an a.e.-unique $g_E \in L^q(E)$ with $\Phi(f) = \int f g_E$ for every $f \in L^p(E)$, and $\|g_E\|_q \le \|\Phi\|$.

If $F \supseteq E$ is also sigma-finite, then $g_F = g_E$ almost everywhere on $E$, hence $\|g_F\|_q \ge \|g_E\|_q$.

> continued in proofs/imp.riesz-lp.en.2.md
