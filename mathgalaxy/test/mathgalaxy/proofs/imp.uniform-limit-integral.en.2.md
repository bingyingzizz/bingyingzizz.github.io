# imp.uniform-limit-integral · implication · draft translation

**Integrability.** Given $\varepsilon>0$, first choose $n$ so that $2(b-a)\delta_n<\varepsilon/2$. By `thm.riemann-criterion`, choose a partition $P$ such that $\sum_{I\in P}\omega_I(f_n)|I|<\varepsilon/2$, where $I$ ranges over the subintervals of the partition. For $x,y\in I$,
$$f(x)-f(y)\le f_n(x)-f_n(y)+2\delta_n.$$
Take the supremum over $x,y$, multiply by interval lengths and sum to obtain
$$\sum_{I\in P}\omega_I(f)|I|\le\sum_{I\in P}\omega_I(f_n)|I|+2(b-a)\delta_n<\varepsilon.$$
The oscillation criterion now gives integrability of $f$.

> continued in proofs/imp.uniform-limit-integral.en.3.md
