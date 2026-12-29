# 由指数映射在原点的微分
`imp.normal-coord` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `thm.inverse-function` 逆映射定理 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 → `lem.normal-coord-euclidean` 法坐标的欧氏性

代入测地线方程得
$$\Gamma^{k}_{ij}(p)v^{i}v^{j} = 0,$$
对一切方向 $v$ 都要成立。
把 $v$ 换成 $v+w$ 再与 $v$、$w$ 两式相减，得 $\Gamma^{k}_{ij}(p)(v^{i}w^{j}+w^{i}v^{j}) = 0$；分别取两个坐标基向量即得 $\Gamma^{k}_{ij}(p)+\Gamma^{k}_{ji}(p) = 0$，也就是说 $\Gamma^{k}_{ij}(p)$ 的对称部分为零。

> 续见 proofs/imp.normal-coord.5.md
