# imp.banach-spectral-radius · implication · draft translation

Near zero the Neumann expansion is $F(z)=\sum_{n\ge0}a^n z^n$, so the Taylor coefficient of $\varphi(F)$ of order $n$ is $\varphi(a^n)$. Put $M_r=\sup_{|z|\le r}\|F(z)\|$. Continuity and compactness give $M_r<\infty$. By `thm.cauchy-inequality`,
$$|\varphi(a^n)|\le\|\varphi\|M_r r^{-n}.$$
The isometric evaluation map in `prop.bidouble-isometry` gives $\|a^n\|=\sup_{\|\varphi\|\le1}|\varphi(a^n)|\le M_r r^{-n}$. Hence $\limsup_{n\to\infty}\|a^n\|^{1/n}\le1/r$. If $\rho>0$, let $r\uparrow1/\rho$. If $\rho=0$, let $r\to\infty$. In both cases the limit superior is at most $\rho$.

> continued in proofs/imp.banach-spectral-radius.en.5.md
