# imp.schur-sectional-curvature · implication · draft translation

By the formula for pointwise constant sectional curvature (`prop.sectional-curvature-invariance`), at every point
$$R(X,Y)Z=K(p)(g(Y,Z)X-g(X,Z)Y).$$
Apply Gram–Schmidt orthonormalization to a local coordinate frame to obtain a smooth local orthonormal frame; then $K=\langle R(e_1,e_2)e_2,e_1\rangle$ is smooth. Contracting the first and fourth slots gives
$$\operatorname{Ric}_{ij}=(n-1)Kg_{ij},\qquad S=n(n-1)K.$$
Substitute both into the contracted second Bianchi identity (`thm.bianchi-identity`) and use $\nabla g=0$:
$$0=\nabla^i\left(\operatorname{Ric}_{ij}-\frac12 Sg_{ij}\right)
=-\frac{(n-1)(n-2)}2\,\nabla_jK.$$
Since $n\ge3$, the coefficient is nonzero, so $\mathrm dK=0$. Thus $K$ is c

> continued in proofs/imp.schur-sectional-curvature.en.3.md
