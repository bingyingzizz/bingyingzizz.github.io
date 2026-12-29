# 用公共平凡化引理构造逐纤维运算
`imp.bundle-operations-smooth` · 推出 · strong 边 · 根 `../`

`def.bundle-operations` 向量丛的逐纤维运算 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `prop.tensor-vs-basis` 纯张量映射的双线性与张量积维数 + `prop.exterior-basis-vs` 外幂的基与维数 + `prop.dual-map-transpose` 对偶映射的矩阵是转置矩阵 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.bundle-operations-smooth` 丛运算的光滑结构

**第 1 条。** 设 $E,E'$ 的平凡化在 $p$ 处为 $\Phi_{\alpha,p},\Phi'_{\alpha,p}$。依次取
$$L_{\alpha,p}=\Phi_{\alpha,p}\oplus\Phi'_{\alpha,p},\qquad(\Phi_{\alpha,p}^{-1})^*,\qquad\Phi_{\alpha,p}\otimes\Phi'_{\alpha,p},\qquad\Lambda^j\Phi_{\alpha,p}.$$
由 `prop.tensor-vs-basis` 与 `prop.exterior-basis-vs`，张量积与外幂在标准基下分别等同于 $\mathbb K^{kl}$ 与 $\mathbb K^{\binom kj}$。直和、张量积与外幂保持线性

> 续见 proofs/imp.bundle-operations-smooth.3.md
