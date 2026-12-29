# 按列指定基向量的像并展开复合
`imp.matrix-linear-map` · 推出 · strong 边 · 根 `../`

`prop.coordinate-isomorphism` 坐标同构 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.linear-hom-operations` 线性映射的运算 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.matrix-linear-map` 线性映射 ⟷ 矩阵

$$(S \circ T)(v_j) = S\Bigl( \sum_i a_{ij} w_i \Bigr) = \sum_i a_{ij} S(w_i) = \sum_i a_{ij} \sum_k b_{ki} u_k = \sum_k \Bigl( \sum_i b_{ki} a_{ij} \Bigr) u_k$$

括号里正是 $(BA)_{kj}$，故 $[S \circ T] = BA$。∎

> 陪域的有序基确定每个像向量的坐标，定义域的有序基确定这些坐标列的排列顺序。
