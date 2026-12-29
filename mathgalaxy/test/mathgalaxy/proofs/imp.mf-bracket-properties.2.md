# 由乘积法则得到导子，再展开交换子并消去混合二阶导数
`imp.mf-bracket-properties` · 推出 · strong 边 · 根 `../`

`def.lie-bracket` Lie 括号 + `def.vector-field` 向量场 + `prop.vector-field-derivation` 光滑向量场与导子 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.mixed-partials` 混合偏导相等 → `prop.lie-bracket-coordinate` Lie 括号的坐标公式

$$[X,Y]f = \sum_{i,j}\Bigl(X^{j}\partial_{j}\bigl(Y^{i}\partial_{i}f\bigr) - Y^{i}\partial_{i}\bigl(X^{j}\partial_{j}f\bigr)\Bigr).$$

展开后，二阶导数项是 $X^{j}Y^{i}\,\partial_{j}\partial_{i}f$ 与 $-Y^{i}X^{j}\,\partial_{i}\partial_{j}f$。$f$ 光滑，由 `thm.mixed-partials`，混合二阶偏导可交换，所以对每组 $i,j$ 这两项相消。在余下的第二组一阶项中交换求和指标的名称，得到

$$[X,Y]f = \sum_{i}\Bigl(\sum_{j}\bigl(X^{j}\partial_{j}Y^{i} - Y^{j}\partial_{j}X^{i}\bigr)\Bigr)\partial_{i}f .$$

> 续见 proofs/imp.mf-bracket-properties.3.md
