# 紧子集落在某一层
`imp.countable-colimit-qseparated` · 推出 · strong 边 · 根 `../`

`prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.compact-basic-operations` 紧性的基本操作 + `lem.qseparated-ind-inclusions` 拟分离即含入的滤过余极限 + `prop.cond-filtered-colimit` 凝聚态集的滤过余极限 → `prop.countable-colimit-qseparated` 可数递增余极限是拟分离的

从紧 Hausdorff 测试空间 $T$ 出发的连续映射像紧，故经某个 $S_n$ 连续分解，且同一映射的任意两个代表在公共阶段相等。于是 $C(T,X)\cong\varinjlim_n C(T,S_n)$ 自然成立。由 `prop.cond-filtered-colimit`，滤过余极限逐点计算，故得到所述凝聚态余极限。最后，即使各层本身超出测试界，也可取所有包含在某个 $S_n$ 中、基数小于 $\kappa$ 的紧子集。它们在共同层中作有限并后仍在此族中。每个界内测试空间的像都落在该族的某个成员中，因此同一逐点论证将 $\underline X$ 表成界内紧 Hausdorff 空间沿含入的滤过余极限。由

> 续见 proofs/imp.countable-colimit-qseparated.3.md
