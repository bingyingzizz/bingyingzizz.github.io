# imp.uniform-abel-dirichlet · implication · draft translation

$$\Bigl|\sum_{k=m+1}^{n}u_kv_k\Bigr|\le\beta\,\bigl(|v_n|+|v_n-v_{m+1}|\bigr)\le\beta\,\bigl(2|v_n|+|v_{m+1}|\bigr).$$

Given an error tolerance $\eta>0$, take $\varepsilon=\eta/(1+3K)$. By `thm.uniform-cauchy-series`, there exists $N$ such that whenever $k>m\ge N$, we have, for every $x$, the estimate $|B_k|<\varepsilon$. With $\beta=\varepsilon$, the right side above is at most $3K\varepsilon$.

Thus every sufficiently late finite tail has absolute value at most $3K\varepsilon<\eta$, including when $K=0$. The bound is independent of $n,m,x$. Applying `thm.uniform-cauchy-series` again shows that $\sum u_nv_n$ converges uniformly on $X$. ∎

[Chinese original](./imp.uniform-abel-dirichlet.md)
