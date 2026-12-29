# 任意坐标与正交基的换算
`imp.riemannian-volume-form` · 推出 · strong 边 · 根 `../`

`def.volume-form` 体积形式 + `def.riemannian-metric` Riemann 度量 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.det-multiplicative` 行列式的乘性 + `prop.exterior-basis-vs` 外幂的基与维数 → `prop.riemannian-volume-form` 黎曼体积形式存在唯一性

零维时按定向符号取值，局部常值即光滑。正维时任取坐标切基 $\partial_i$，在一点对它作 Gram–Schmidt；若所得标准正交基定向为负，翻转首向量，得正向基 $e_j$。写 $\partial_i=\sum_jA_{ji}e_j$，则 $G=A^{\mathsf T}A$，$\det G=(\det A)^2>0$，$\operatorname{sgn}(\det A)=\varepsilon$。归一化的最高次形式在坐标基上的值必为 $\det A=\varepsilon\sqrt{\det G}$。反过来此式定义的局部最高次形式在任意正向标准正交基上取值 $1$，因为两组这样的基之间的变换为行列式为一的正交矩阵。它在各卡光滑（正定矩阵行列式为正），重叠处因逐点唯一性相同，故拼成全局形式。反

> 续见 proofs/imp.riemannian-volume-form.2.md
