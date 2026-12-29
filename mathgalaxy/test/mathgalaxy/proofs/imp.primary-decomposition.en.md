# imp.primary-decomposition · implication · draft translation

prop.generalized-multiplicity + prop.char-poly-basic ⇒ thm.primary-decomposition

Eliminate the other components using the remaining factors

By the root criterion for characteristic polynomials, every $\lambda_i$ is an eigenvalue. The dimension formula for generalized eigenspaces gives the dimensions and invariance of all summands. Suppose $\sum_i v_i=0$, where $v_i\in G_{\lambda_i}$. Fix $i$ and apply
$$P_i=\prod_{j\ne i}(T-\lambda_jI)^{m_j}.$$
Each factor is a polynomial in $T$ and they commute, so all summands except the $i$th are annihilated, yielding $P_i v_i=0$.

> continued in proofs/imp.primary-decomposition.en.2.md
