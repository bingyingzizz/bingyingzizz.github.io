# 在两像之并中取闭对角线的逆像，再用满态射的拉回
`imp.weak-hausdorff-qseparated` · 推出 · strong 边 · 根 `../`

`thm.qcqs-chaus-equiv` 拟紧与拟紧拟分离的判据 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `lem.weak-hausdorff-qseparated` 弱 Hausdorff 空间的凝聚态化拟分离

**(2)** $A$ 拟紧，由 `thm.qcqs-chaus-equiv` 可取界内紧 Hausdorff 空间 $S_1$ 与满态射 $\underline{S_1}\to A$（可取自由紧 Hausdorff 空间）；$B$ 同样有 $\underline{S_2}\to B$。由 `prop.topos-is-pretopos`，拓扑斯中满态射在拉回下稳定。先在第一分量拉回，再在第二分量拉回，两次所得满态射的复合
$$\underline{S_1}\times_{\underline{X}}\underline{S_2}\to A\times_{\underline{X}}B$$
仍是满态射

> 续见 proofs/imp.weak-hausdorff-qseparated.3.md
