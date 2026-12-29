# 用矩阵单位提取系数理想
`imp.matrix-ring-two-sided-ideals` · 推出 · strong 边 · 根 `../`

`def.ideal` 理想 + `def.simple-ring` 单环 + `thm.matrix-ring` M_n(K) 是环 → `thm.matrix-ring-two-sided-ideals` 矩阵环的双边理想

$M_n(R)$ 按矩阵加法与乘法构成含幺环。设 $I$ 是 $R$ 的双边理想。$M_n(I)$ 含零且对差封闭。用 $M_n(R)$ 中的矩阵从左或从右乘它的元素，所得每个条目都是 $I$ 中元素与环元之积的有限和，仍在 $I$ 中。故 $M_n(I)$ 是双边理想。

反之设 $J$ 是 $M_n(R)$ 的双边理想，$E_{ij}$ 为矩阵单位。令 $I$ 为所有 $a\in R$ 使 $aE_{11}\in J$。它含零且对差封闭。若 $a\in I$、$r\in R$，则
$$raE_{11}=(rE_{11})(aE_{11}),\qquad arE_{11}=(aE_{11})(rE_{11})$$
都在 $J$ 中，故 $I$ 是 $R$ 的双边理想。

> 续见 proofs/imp.matrix-ring-two-sided-ideals.2.md
