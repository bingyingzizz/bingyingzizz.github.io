# imp.egorov · implication · reviewed translation

**2. The intersection lies in the set of failure of convergence.** If $x\in\bigcap_nE_n(k)$ then infinitely many $m$ satisfy $|f_m(x)-f(x)|\ge k^{-1}$, so $f_n(x)\not\to f(x)$ and $x\in N$. Hence $\bigcap_nE_n(k)\subseteq N$. Equality need not hold, but inclusion suffices.

**3. Continuity from above.** Since $\mu(X)<\infty$, the measures of the decreasing sets converge to the measure of their intersection, giving $\mu(E_n(k))\to\mu(\bigcap_nE_n(k))\le\mu(N)=0$.

**4. Choice of $n_k$ and union.** Given $\varepsilon>0$, for each $k$ choose $n_k$ with $\mu(E_{n_k}(k))<\varepsilon2^{-k}$. Put $E=\bigcup_kE_{n_k}(k)$. By countable subadditivity $\mu(E)<\varepsilon$.

> continued in proofs/imp.egorov.en.3.md
