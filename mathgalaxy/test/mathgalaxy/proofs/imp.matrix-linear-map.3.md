# 按列指定基向量的像并展开复合
`imp.matrix-linear-map` · 推出 · strong 边 · 根 `../`

`prop.coordinate-isomorphism` 坐标同构 + `prop.linear-extension-basis` 由基上的值确定线性映射 + `prop.linear-hom-operations` 线性映射的运算 + `def.matrix-operations` 矩阵的加法与乘法 → `thm.matrix-linear-map` 线性映射 ⟷ 矩阵

对任意线性映射 $T,U_0:V\to W$ 和标量 $c$，由坐标同构的线性性，$(T+cU_0)(v_j)$ 的坐标列是 $T(v_j)$ 的坐标列加上 $U_0(v_j)$ 的坐标列的 $c$ 倍。逐列比较就得到矩阵表示的线性。

**复合对应乘法**：设 $T : V \to W$、$S : W \to U$，$S$ 在 $\mathcal{C}, \mathcal{E}$ 下的矩阵为 $B$（$\mathcal E=(u_1,\ldots,u_{\dim U})$），$T$ 在 $\mathcal{B}, \mathcal{C}$ 下的矩阵为 $A$。则

$$(S \circ T)(v_j) = S\Bigl( \sum_i a_{ij} w_i \Bigr) = \sum_i a_{ij} S(w_i) = \sum_i a_{ij} \sum_k b_{ki} u_k = \sum_k \Bigl( \sum_i b_{ki} a_{ij} \Bigr) u_k$$

> 续见 proofs/imp.matrix-linear-map.4.md
