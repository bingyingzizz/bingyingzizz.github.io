# imp.newman-contour · implication · draft translation

cor.heine-borel + thm.dct + thm.cauchy-goursat + thm.cauchy-integral-formula + def.contour-integral + def.analytic-continuation + def.holomorphic ⇒ lem.newman-tauberian

Apply the Cauchy integral formula with kernel $F=e^{zT}(1+z^{2}/R^{2})$ and estimate the contour in pieces

Write $B=\sup_{t\ge0}|f(t)|$. For $T>0$ set $g_{T}(z)=\int_{0}^{T}f(t)e^{-zt}\,\mathrm{d}t$. On $|z|\le R$ the difference quotients of the integrand with respect to $z$, with increments of modulus at most $1$, are bounded by $BT e^{(R+1)T}$. Dominated convergence thus permits complex differentiation under the integral sign, so the truncated transform is entire. For $\operatorname{Re}z>0$,

> continued in proofs/imp.newman-contour.en.2.md
