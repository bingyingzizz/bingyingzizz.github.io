# 用去盘对的相对类追踪接缝在同调中的像
`imp.surface-connected-sum-mv` · 推出 · strong 边 · 根 `../`

`prop.connected-sum-seam` 连通和的接缝邻域 + `thm.rado` Radó 定理 + `lem.triangulated-surface-local` 剖分曲面的局部结构 + `thm.mv-homology` Mayer–Vietoris（同调） + `thm.excision` 切除定理 + `prop.relative-homology-functoriality` 相对同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `thm.long-exact-pair` 对的长正合列 + `thm.sphere-homology` 球面的同调 + `prop.h0-components` H₀ 与分支 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.abelian-group-rank-additivity` 秩的可加性 + `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较 → `prop.surface-connected-sum-homology` 连通和的定向性与一阶同调秩

$$0\to H_2(X)\to\mathbb Z\xrightarrow{d}H_1(M^\circ)\oplus H_1(N^\circ)\to H_1(X)\to0.$$
$d(1)$ 的两分量是两侧的边界圆类，至多差符号。两因子都可定向时 $d=0$，否则至少一个分量有无限阶，$d$ 为单射。故 $H_2(X)$ 

> 续见 proofs/imp.surface-connected-sum-mv.16.md
