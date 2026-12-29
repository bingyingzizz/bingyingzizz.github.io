# 用矩阵单位提取系数理想
`imp.matrix-ring-two-sided-ideals` · 推出 · strong 边 · 根 `../`

`def.ideal` 理想 + `def.simple-ring` 单环 + `thm.matrix-ring` M_n(K) 是环 → `thm.matrix-ring-two-sided-ideals` 矩阵环的双边理想

对任意 $A=(a_{ij})$ 有
$$E_{1i}AE_{j1}=a_{ij}E_{11}.$$
故 $A\in J$ 蕴含每个 $a_{ij}\in I$。反之若 $a\in I$，则 $aE_{ij}=E_{i1}(aE_{11})E_{1j}\in J$，而条目全在 $I$ 中的矩阵是这类矩阵的有限和。因此 $J=M_n(I)$。比较 $(1,1)$ 位置可见 $I$ 唯一。

于是 $I\mapsto M_n(I)$ 是双边理想之间的双射，把零理想送到零理想，把 $R$ 送到 $M_n(R)$。两个环都非零，所以一个环只有这两个双边理想，当且仅当另一个环也是如此。 ∎

> 设 $R$ 是含幺环且 $n\ge1$。$I\mapsto M_n(I)$ 是 $R$ 的双边理想到 $M_n(R)$ 的双边理想的双射，因而两个环同时为单环或同时不是单环。
