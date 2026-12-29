# 用去盘对的相对类追踪接缝在同调中的像
`imp.surface-connected-sum-mv` · 推出 · strong 边 · 根 `../`

`prop.connected-sum-seam` 连通和的接缝邻域 + `thm.rado` Radó 定理 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `thm.mv-homology` Mayer–Vietoris（同调） + `thm.excision` 切除定理 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `thm.long-exact-pair` 对的长正合列 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.abelian-group-rank-additivity` 秩的可加性 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 → `prop.surface-connected-sum-homology` 连通和的定向性与一阶同调秩

在前一种情形为 $\mathbb Z$，后一种为零。再对 $X$ 使用剖分曲面的顶维同调判据，得 $u_X=\max(u_M,u_N)$。于是 $\operatorname{im}d$ 的秩恰为 $u_X$。有限直和的秩是各项秩之和，从中减去像的秩即得


> 续见 proofs/imp.surface-connected-sum-mv.17.md
