# 有限坐标分离与可数加权距离
`imp.weak-star-metrizable` · 推出 · strong 边 · 根 `../`

`prop.metric-ball-basis` 度量开球基与分离性 + `prop.weak-star-net` 弱星收敛的判据 + `def.countable-choice` 可数选择公理 + `prop.finite-dimensional-subspace-closed` 有限维子空间的闭性 + `thm.hahn-banach` Hahn–Banach 定理 + `def.vs` 代数基 + `thm.geometric-series` 几何级数 + `prop.banach-hamel-uncountable` 无限维 Banach 空间的代数基不可数 → `prop.weak-star-metrizable` 全对偶空间的弱星可度量性

给定 $x\in E$，邻域 $|f(x)|<1$ 包含一个基邻域。设对应条件组的向量张成 $F$。若 $x\notin F$，由有限维子空间的闭性，$d=\inf_{y\in F}\|x-y\|>0$。在 $F+\mathbb K x$ 上令 $u(y+tx)=t$。分解唯一，且 $\|y+tx\|\ge |t|d$，故 $u$ 有界。由 Hahn–Banach 定理延拓为 $f\in E^*$，它满足该组全部零点约束，却有 $f(x)=1$，矛盾。因此所有测试向量张成 $E$。逐项舍去已由先前项张成的向量，就得到至多可数的代数基。

> 续见 proofs/imp.weak-star-metrizable.3.md
