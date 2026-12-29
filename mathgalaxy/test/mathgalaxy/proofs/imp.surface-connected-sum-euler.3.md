# 沿接缝比较定向，再由示性数求秩
`imp.surface-connected-sum-euler` · 推出 · strong 边 · 根 `../`

`prop.orientation-double-cover` 定向双覆盖 + `prop.eulerchar-connected-sum` 连通和的 Euler 示性数 + `prop.connected-sum-seam` 连通和的接缝邻域 + `thm.rado` Radó 定理 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `prop.h0-components` H₀ 与分支 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `thm.euler-characteristic` Euler 示性数 → `prop.surface-connected-sum-homology` 连通和的定向性与一阶同调秩

对 $S=M,N,X$ 分别取有限剖分。由 `thm.rado`、`lem.triangulated-surface-local` 和 `prop.h0-components`，可定向时 $H_2(S;\mathbb Z)\cong\mathbb Z$，不可定向时为零，更高次同调均为零。连通流形局部道路连通，各道路分支开，故只有一个道路分支，$H_0(S;\mathbb Z)\cong\mathbb Z$。无限循环群的秩为一，零群的秩为零，故 $b_2=1-u_S$，$b_0=1$。由 `thm.euler-characteristic` 得 $\chi(S)=2-r_S-u_S$。代入 $\chi(X)=\chi(M)+\chi(N)-2$ 即

> 续见 proofs/imp.surface-connected-sum-euler.4.md
