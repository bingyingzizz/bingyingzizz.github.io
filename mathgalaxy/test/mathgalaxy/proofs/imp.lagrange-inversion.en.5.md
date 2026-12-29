# imp.lagrange-inversion · implication · draft translation

**Proof over $K$.** Since $\varphi_0$ is invertible in $K$, it follows from `prop.formal-series-laws` that $\varphi$ is a unit. Put $f(t):=t/\varphi(t)=\varphi_0^{-1}t+\cdots$. The solution $w$ satisfies $f(w(x))=x$. The linear coefficient of $w$ is nonzero since $\varphi_0\ne0$, so we can solve successively for the coefficients of $g(x)=\sum_{j\ge1}g_jx^j$ such that $w(g(x))=x$. Indeed, in $[x^j]w(g(x))$ the only term involving $g_j$ is $\varphi_0g_j$. All other terms involve only previously determined coefficients, so each step uniquely determines $g_j$. Since every inner series has zero constant term, computation through any fixed degree only requires truncation at that degree, where associativity of 

> continued in proofs/imp.lagrange-inversion.en.6.md
