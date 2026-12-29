# imp.distribution-one-form-kernel · implication · draft translation

Near $p$ write $\omega=\sum_ia_i\,\mathrm dx^i$, reorder the coordinates so that $a_n(p)\ne0$, and shrink the neighborhood so that $a_n$ is everywhere nonzero. The vector fields
$$X_j=\partial_j-\frac{a_j}{a_n}\,\partial_n\qquad(1\le j\le n-1)$$
are smooth and pointwise linearly independent, and satisfy $\omega(X_j)=0$. Since $\omega_q\ne0$, by `thm.rank-nullity` the dimension of $\ker\omega_q$ is $n-1$, so these fields form a local frame for it. By `prop.distribution-local-frame`, $\ker\omega$ is a smooth tangent distribution.

When $n=1$, the empty frame spans the zero distribution.

> continued in proofs/imp.distribution-one-form-kernel.en.3.md
