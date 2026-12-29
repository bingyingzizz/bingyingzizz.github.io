# imp.matrix-spectral-radius · implication · draft translation

Set $S=UD$ and use the vector norm $p(x)=\|S^{-1}x\|_\infty$. Write $y=S^{-1}x$; applying the triangle inequality row by row gives
$$p(Ax)=\|D^{-1}TDy\|_\infty\le(\rho(A)+\varepsilon)p(x).$$
Repeated application shows that the corresponding induced norm satisfies $\|A^k\|_p\le(\rho(A)+\varepsilon)^k$. By equivalence of norms independently of $k$ there is $C_\varepsilon>0$ such that
$$N(A^k)^{1/k}\le C_\varepsilon^{1/k}(\rho(A)+\varepsilon).$$
First let $k\to\infty$; the limit superior is at most $\rho(A)+\varepsilon$ and the limit inferior at least $\rho(A)$. Then let $\varepsilon\downarrow0$ to obtain the formula.

> continued in proofs/imp.matrix-spectral-radius.en.5.md
