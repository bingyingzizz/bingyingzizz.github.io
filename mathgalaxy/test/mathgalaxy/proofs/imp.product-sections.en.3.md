# imp.product-sections · implication · draft translation

If $E_n\in\mathcal C_k$ tends monotonically to $E$, then $u_{E_n}\to u_E$ and $m(E_n\cap R_k)\to m(E\cap R_k)$. Use continuity from below in the increasing case, and continuity from above in the decreasing case, since both $\nu(Y_k)$ and $m(R_k)$ are finite. By `prop.measurable-closure`, $u_E$ is measurable. Moreover, $0\le u_{E_n}\le\nu(Y_k)\mathbf1_{X_k}$, with an integrable right-hand side, so the dominated convergence theorem permits taking limits in the integral equality. Hence $\mathcal C_k$ is a monotone class. By `cor.algebra-monotone-class` and `prop.product-sigma-generated`, it is the full product $\sigma$-algebra.

> continued in proofs/imp.product-sections.en.4.md
