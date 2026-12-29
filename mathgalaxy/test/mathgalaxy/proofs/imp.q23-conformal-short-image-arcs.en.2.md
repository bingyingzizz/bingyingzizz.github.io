# imp.q23-conformal-short-image-arcs · implication · draft translation

$$L(r)^2\le\pi r\int_{C_r}|g'(z)|^2\,ds.$$

By `thm.cauchy-higher-derivative`, a biholomorphic map and its inverse are smooth. With polar coordinates centered at $\xi$, apply `thm.change-of-variables-manifold`, the nonnegative-function result `thm.tonelli`, and the real Jacobian formula of `prop.holomorphic-real-jacobian`, namely $|g'|^2$. For $0<R<1$ we have

$$\int_0^R\frac{L(r)^2}{r}\,dr\le\pi\iint_{D_R}|g'|^2\,dx\,dy=\pi\,\operatorname{Area}(g(D_R))<\infty.$$

> continued in proofs/imp.q23-conformal-short-image-arcs.en.3.md
