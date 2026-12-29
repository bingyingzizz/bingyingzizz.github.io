# 把函子在态射集上的作用化为与单位的后复合
`imp.adjoint-ff` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjunction-unit` 单位与余单位 + `def.ff-faithful` 忠实 / 满 / 全忠实 → `prop.adjoint-full-faithful` 全忠实与单位

设 $F \dashv G$。对 $X, Y \in \mathcal{C}$，串起伴随的同构：

$$\operatorname{Hom}_{\mathcal{C}}(X, Y) \xrightarrow{\ F\ } \operatorname{Hom}_{\mathcal{D}}\bigl(F(X), F(Y)\bigr) \xrightarrow{\ \Phi_{X, F(Y)}\ } \operatorname{Hom}_{\mathcal{C}}\bigl(X, G F(Y)\bigr)$$

> 续见 proofs/imp.adjoint-ff.2.md
