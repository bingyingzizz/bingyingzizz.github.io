# 把反射粘合的圆柱分成两个莫比乌斯带
`dep.eulercharnonor-klein` · 推出 · strong 边 · 根 `../`

`ex.klein-bottle` 克莱因瓶 + `def.mobius-band` 莫比乌斯带 + `def.connected-sum` 连通和 + `prop.surface-connected-sum-homology` 连通和的定向性与一阶同调秩 + `prop.eulerchar-nonorientable` Euler 示性数与不可定向亏格 + `thm.classification-surfaces` 闭曲面分类定理 + `prop.rp2-mobius-complement` 实射影平面去盘的莫比乌斯带模型 + `prop.rp2-orientation` 实射影平面的闭性与定向性 → `prop.klein-bottle-decomposition` 克莱因瓶的连通和分解

**具体粘合。** 先把正方形的上下边按平移粘合，纵坐标成为 $\mathbb R/\mathbb Z$ 中的 $t$。再用左、右边的反向粘合，得到
$([0,1]\times(\mathbb R/\mathbb Z))/((0,t)\sim(1,-t)).$
反射 $t\mapsto-t$ 分别保持两个闭半圆 $[-1/4,1/4]$ 和 $[1/4,3/4]$（模整数），并在各段内交换端点。以

> 续见 proofs/dep.eulercharnonor-klein.2.md
