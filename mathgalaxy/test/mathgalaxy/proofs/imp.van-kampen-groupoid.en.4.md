# imp.van-kampen-groupoid · implication · draft translation

**Subdividing paths.** Let $\alpha$ be a path in $X$. By `cor.heine-borel`, $[0,1]$ is compact. Apply `lem.lebesgue-number` to the open cover $\{\alpha^{-1}(U),\alpha^{-1}(V)\}$ to obtain a partition $0=t_0<t_1<\cdots<t_n=1$ so that each $\alpha([t_{k-1},t_k])$ is contained in $U$ or $V$. Set $\alpha_k(s)=\alpha((1-s)t_{k-1}+st_k)$. Concatenating $\alpha_1,\ldots,\alpha_n$ in order gives the composition of $\alpha$ with a continuous map $[0,1]\to[0,1]$ fixing $0,1$. By the reparametrization clause of `lem.path-product`, in $\Pi_1(X)$
$$[\alpha]=[\alpha_n]\circ\cdots\circ[\alpha_1].$$

> continued in proofs/imp.van-kampen-groupoid.en.5.md
