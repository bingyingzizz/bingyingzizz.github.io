# 按列指定基向量的像并展开复合
`imp.matrix-linear-map` · 推出 · strong 边 · 根 `../`

`prop.coordinate-isomorphism` 坐标同构 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.linear-hom-operations` 线性映射的运算 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.matrix-linear-map` 线性映射 ⟷ 矩阵

记 $\mathcal B=(v_1,\ldots,v_n)$、$\mathcal C=(w_1,\ldots,w_m)$。由坐标同构，矩阵第 $j$ 列唯一指定一个向量 $\sum_i a_{ij}w_i$。让 $v_j$ 映到这个向量，由基上的值确定线性映射，得到唯一的 $T$。所以每个矩阵都来自恰好一个线性映射。

若 $v=\sum_j x_jv_j$，则 $T(v)=\sum_i(\sum_j a_{ij}x_j)w_i$。括号内是矩阵与坐标列相乘所得的第 $i$ 项，这就给出了像的坐标公式。

> 续见 proofs/imp.matrix-linear-map.3.md
