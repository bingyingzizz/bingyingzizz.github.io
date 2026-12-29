# 有限开覆盖与取值模式刻画一致全有界性
`imp.fa-ascoli` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.equicontinuous` 等度连续 + `def.totally-bounded` 全有界 + `prop.ck-uniform-metric` 连续映射空间的一致度量 → `thm.arzela-ascoli-general` 广义 Arzelà–Ascoli

若函数族为空或定义域为空，则函数族至多含一个函数，结论显然。设 $\varepsilon>0$。

先设 $\mathcal H$ 全有界。取该族中有限个函数组成一致距离下的 $\varepsilon/4$ 网。在任意 $x\in K$ 取值不会增大距离，故像族逐点全有界。由网中各函数的连续性，存在 $x$ 的共同开邻域，使每个网中函数在邻域内的值与在 $x$ 处的值相距小于 $\varepsilon/4$。任取 $f\in\mathcal H$，在两点分别用同一个网中函数逼近，三角不等式给出距离小于 $3\varepsilon/4$，即等度连续。

> 续见 proofs/imp.fa-ascoli.2.md
