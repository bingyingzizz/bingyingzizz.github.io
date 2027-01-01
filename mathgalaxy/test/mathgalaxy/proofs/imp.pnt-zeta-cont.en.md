# imp.pnt-zeta-cont · implication · draft translation

prop.zeta-series-holomorphic + thm.dct + def.analytic-continuation + lem.abel-summation-integral ⇒ prop.zeta-continuation

Partial summation yields $\zeta(s)=s/(s-1)-s\int\{x\}x^{-s-1}dx$

For $\operatorname{Re}s>1$ and a positive integer $N$, apply `lem.abel-summation-integral` to the integer points $n$ in $[1,N]$, unit weights, and $f(x)=x^{-s}$. Here $A(x)=\lfloor x\rfloor$ and $f'(x)=-s x^{-s-1}$, so
$$\sum_{n\le N}n^{-s}=N^{1-s}+s\int_{1}^{N}\lfloor x\rfloor\,x^{-s-1}\,\mathrm{d}x.$$

Let $N\to\infty$. Since $\operatorname{Re}s>1$, we have $N^{1-s}\to0$. Now write $\lfloor x\rfloor=x-\{x\}$:

> continued in proofs/imp.pnt-zeta-cont.en.2.md
