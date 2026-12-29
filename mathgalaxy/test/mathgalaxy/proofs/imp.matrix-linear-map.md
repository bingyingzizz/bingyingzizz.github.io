# 按列指定基向量的像并展开复合
`imp.matrix-linear-map` · 推出 · strong 边 · 根 `../`

`prop.coordinate-isomorphism` 坐标同构 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.linear-hom-operations` 线性映射的运算 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.matrix-linear-map` 线性映射 ⟷ 矩阵

线性映射在逐点运算下构成向量空间，两个线性映射的复合仍是线性映射。矩阵的加法和数乘逐项进行，向量空间公理逐项由标量的运算律得到。

记 $\mathcal B=(v_1,\ldots,v_n)$、$\mathcal C=(w_1,\ldots,w_m)$。由坐标同构，矩阵第 $j$ 列唯一指定一个向量 $\sum_i a_{ij}w_i$。让 $v_j$ 映到这个向量，由基上的值确定线性映射，得到唯一的 $T$。所以每个矩阵都来自恰好一个线性映射。

> 续见 proofs/imp.matrix-linear-map.2.md
