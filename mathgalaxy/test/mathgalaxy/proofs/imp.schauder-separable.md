# 截断基展开并将系数取整到有理网格
`imp.schauder-separable` · 推出 · strong 边 · 根 `../`

`def.schauder-basis` Schauder 基 + `def.norm` 范数 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 → `prop.schauder-separable` 有 Schauder 基的空间可分

设基为 $(e_n)$。对正整数 $m$，取前 $m$ 个基向量的线性组合，将复系数分成实部和虚部，实系数只计一个坐标。每个实坐标均取 $k/m$，其中 $k$ 为整数且 $|k|\le m^2$。逐个 $m$ 列出这些有限集合，所得并集至多可数。给定 $x$ 和 $\varepsilon>0$，取基展开的前 $N$ 项使余项范数小于 $\varepsilon/2$。由阿基米德性质，可取 $m\ge N$ 大于前 $N$ 个系数的模的最大值加一，且 $(2/m)\sum_{j=1}^N\|e_j\|<\varepsilon/2$。将各实坐标 $t$ 替换为 $\lfloor mt\rfloor/m$，由 $|t|<m-1$ 知取整后的分子绝对值不超过 $m^2$，其余系数取零。每个系数的误差至多 $2/m$，由三角不等式所得向量距 $x$ 小于 $\varepsilon$。
