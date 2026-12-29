# 在两像之并中取闭对角线的逆像，再用满态射的拉回
`imp.weak-hausdorff-qseparated` · 推出 · strong 边 · 根 `../`

`thm.qcqs-chaus-equiv` 拟紧与拟紧拟分离的判据 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `lem.weak-hausdorff-qseparated` 弱 Hausdorff 空间的凝聚态化拟分离

**(1)** 令 $K=f_1(S_1)\cup f_2(S_2)$，它是 $S_1\sqcup S_2$ 的像，故由 `prop.weak-hausdorff-basic` 知 $K$ 紧 Hausdorff。$S_1\times_XS_2=S_1\times_KS_2$ 是 $S_1\times S_2$ 中到 Hausdorff 空间的两个连续映射的等化子，故闭，从而紧 Hausdorff。

> 续见 proofs/imp.weak-hausdorff-qseparated.2.md
