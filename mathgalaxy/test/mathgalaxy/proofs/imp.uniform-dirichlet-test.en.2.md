# imp.uniform-dirichlet-test · implication · draft translation

Suppose $|B_k|\le\beta$ for $m<k\le n$. Since $(v_k)$ is monotone, the differences $v_{k+1}-v_k$ are either all nonnegative or all nonpositive, so $\sum_{k=m+1}^{n-1}|v_{k+1}-v_k|=|v_n-v_{m+1}|$. By `thm.triangle`,

$$\Bigl|\sum_{k=m+1}^{n}u_kv_k\Bigr|\le\beta\,\bigl(|v_n|+|v_n-v_{m+1}|\bigr)\le\beta\,\bigl(2|v_n|+|v_{m+1}|\bigr).$$

We have $B_k=S_k-S_m$, hence $|B_k|\le2M$. Given an error tolerance $\eta>0$, take $\varepsilon=\eta/(1+6M)$. Since $v_n\to0$ uniformly, there exists $N$ such that whenever $k\ge N$, we have, for every $x$, the estimate $|v_k(x)|<\varepsilon$. For $n>m\ge N$ the right side is at most $6M\varepsilon$.

> continued in proofs/imp.uniform-dirichlet-test.en.3.md
