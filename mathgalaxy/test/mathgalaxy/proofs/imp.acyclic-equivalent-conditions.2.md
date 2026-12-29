# 先固定覆盖，再沿覆盖筛细化
`imp.acyclic-equivalent-conditions` · 推出 · strong 边 · 根 `../`

`def.acyclic-sheaf` 无环层 + `prop.cech-as-colim` Čech 上同调是沿覆盖筛的余极限 + `cor.cech-acyclic-cover` 无环覆盖判据 + `prop.acyclic-iff-cech` 无环 ⟺ Čech 上同调为零 + `prop.cech-fixed-sieve-comparison` 固定筛的上同调与 Čech 复形 → `prop.acyclic-equivalent-conditions` 无环层的固定覆盖判据

反过来，对任一 $X$ 及其覆盖筛 $R$，取 $R$ 内全部箭头为覆盖族。小性保证它们组成集合，并且生成的筛恰为 $R$。依 `prop.cech-fixed-sieve-comparison`，固定筛的正次上同调由该覆盖复形计算，按假设全为零。再由 `prop.cech-as-colim`，沿这些筛取滤过余极限即得 $\check H^n(X,M)=0$（$n>0$）。这对每个对象都成立，由 `prop.acyclic-iff-cech` 得 $M$ 无环。

> 每个覆盖筛都可以用它的全体箭头生成。
