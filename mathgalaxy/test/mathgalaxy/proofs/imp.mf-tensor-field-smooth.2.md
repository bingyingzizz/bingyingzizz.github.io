# 由切向量和余向量的换卡公式构造张量丛
`imp.mf-tensor-field-smooth` · 推出 · strong 边 · 根 `../`

`def.tensor-field` 张量场 + `def.tensor-product-vs` 张量积（向量空间） + `def.cotangent-bundle` 余切丛 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `thm.tensor-universal-property` 张量积的万有性质 + `lem.bundle-structure-from-trivializations` 由局部纤维坐标构造向量丛 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.tensor-bundle-smooth` 张量丛的换卡公式

- $r = 0, s = 1$：$T_{p}^{\ast}M$ 的元素就是余向量，光滑截面即 $1$-形式；
- $r = 1, s = 0$：$T_{p}M$ 的元素就是切向量，光滑截面即向量场。

**丛的构造。** $T^{(r,s)}M := \bigsqcup_{p} T^{(r,s)}_{p}M$ 带投影 $\pi$。取卡 $(U,\varphi)$，令

$$\Phi(T) := \bigl(\varphi(p),\ (T^{i_{1}\cdots i_{r}}_{\ \ j_{1}\cdots j_{s}})\bigr),$$

即「起点」加「全部分量」。

> 续见 proofs/imp.mf-tensor-field-smooth.3.md
