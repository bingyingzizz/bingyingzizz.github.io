# 先固定覆盖，再沿覆盖筛细化
`imp.acyclic-equivalent-conditions` · 推出 · strong 边 · 根 `../`

`def.acyclic-sheaf` 无环层 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `cor.cech-acyclic-cover` 无环覆盖判据 + `prop.acyclic-iff-cech` 无环 ⟺ Čech 上同调为零 + `prop.cech-fixed-sieve-comparison` 固定筛的上同调与 Čech 复形 → `prop.acyclic-equivalent-conditions` 无环层的固定覆盖判据

若 $M$ 无环，任取 $X$ 的覆盖族 $\mathfrak X$。其各阶有限纤维积都是景的对象，故其上 $M$ 的正次上同调均为零。由 `cor.cech-acyclic-cover`，覆盖复形的第 $n$ 次上同调就是 $H^n(X,M)$，在 $n>0$ 时为零。

> 续见 proofs/imp.acyclic-equivalent-conditions.2.md
