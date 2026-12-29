# 完备空间中的开球及其闭包与局部紧情形
`imp.fa-baire-complete` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `def.metric-space` 距离空间 + `def.closed-set` 闭集与闭包 + `def.dependent-choice` 依赖选择原理 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `thm.locally-compact-baire` 局部紧 Hausdorff 是 Baire + `prop.baire-characterizations` Baire 空间的等价刻画 → `thm.baire` Baire 纲定理

先设 $X$ 为完备度量空间，$O_n$ 为稠密开集，任取非空开集 $U_0$。若 $U_{n-1}$ 是非空开集，则 $U_{n-1}\cap O_n$ 非空且开，可在其中取开球 $B(x_n,s_n)$。令 $r_n=\min\{s_n/2,1/(2n)\}$，$U_n=B(x_n,r_n)$。由三角不等式，$\overline{U_n}$ 包含于以 $x_n$ 为中心、半径 $r_n$ 的闭球，因而仍在该交集中。对这样的有限初段应用依赖选择原理，得到整列这样的球。 对 $m,k\ge n$，$x_m,x_k$ 均在 $U_n$ 内，故相距小于 $2/n$。由阿基米德性质，中心列为 Cauchy 列，由完备性收敛到某点 $x$。每个闭包 $\overline{U_n}$ 

> 续见 proofs/imp.fa-baire-complete.2.md
