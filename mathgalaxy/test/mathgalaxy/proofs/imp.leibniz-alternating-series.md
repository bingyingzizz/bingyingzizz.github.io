# 用 Dirichlet 判别法证明收敛，再将余项两两配对
`imp.leibniz-alternating-series` · 推出 · strong 边 · 根 `../`

`thm.abel-dirichlet-series` Abel–Dirichlet 判别法 → `thm.leibniz-alternating-series` 交错级数的 Leibniz 判别法

数列 $c_n=(-1)^{n-1}$ 的部分和只取 $0$ 与 $1$，因而有界；$(b_n)$ 单调且趋于零。由 `thm.abel-dirichlet-series` 的 Dirichlet 判别法，$\sum c_nb_n$ 收敛。

固定 $N$。对 $m\ge1$ 令

$$T_m=(-1)^{N}\bigl(S_{N+2m}-S_N\bigr)=\sum_{j=1}^{2m}(-1)^{j-1}b_{N+j}.$$

两两分组 $T_m=\sum_{i=1}^{m}\bigl(b_{N+2i-1}-b_{N+2i}\bigr)\ge0$。另一种分组给出

$$T_m=b_{N+1}-\sum_{i=1}^{m-1}\bigl(b_{N+2i}-b_{N+2i+1}\bigr)-b_{N+2m}\le b_{N+1},$$

这里用到 $(b_n)$ 单调不增且趋于零，故 $b_n\ge0$。令 $m\to\infty$ 即得 $\lvert S-S_N\rvert\le b_{N+1}$。∎
