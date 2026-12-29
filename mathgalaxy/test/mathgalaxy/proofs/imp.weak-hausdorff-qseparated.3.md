# 在两像之并中取闭对角线的逆像，再用满态射的拉回
`imp.weak-hausdorff-qseparated` · 推出 · strong 边 · 根 `../`

`thm.qcqs-chaus-equiv` 拟紧与拟紧拟分离的判据 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `thm.cond-topos` 固定规模下的凝聚态集范畴是拓扑斯 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.weak-hausdorff-basic` 弱 Hausdorff 的基本性质 + `prop.topos-is-pretopos` 拓扑斯的预拓扑斯性质 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 → `lem.weak-hausdorff-qseparated` 弱 Hausdorff 空间的凝聚态化拟分离

。由 `prop.condensation-sheaf`，左端同构于 $\underline{S_1\times_XS_2}$，由 (1) 它由紧 Hausdorff 空间表示，拟紧。把像上的覆盖拉回后可取有限子覆盖，再复合原满态射，即得像上的有限子覆盖。$\blacksquare$
