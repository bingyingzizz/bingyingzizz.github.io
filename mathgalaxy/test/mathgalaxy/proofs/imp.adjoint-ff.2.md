# 把函子在态射集上的作用化为与单位的后复合
`imp.adjoint-ff` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjunction-unit` 单位与余单位 + `def.ff-faithful` 忠实 / 满 / 全忠实 → `prop.adjoint-full-faithful` 全忠实与单位

第二个箭头是双射，且复合把 $f$ 送到 $G F(f) \circ \eta_{X} = \eta_{Y} \circ f$（前一个等号是 $\Phi$ 的显式公式，后一个是 $\eta$ 的自然性）。所以第一个箭头（即 $F$ 在 Hom 集上的作用）是双射当且仅当

$$\operatorname{Hom}_{\mathcal{C}}(X, Y) \xrightarrow{\ \eta_{Y} \ \circ\, -\ } \operatorname{Hom}_{\mathcal{C}}\bigl(X, G F(Y)\bigr)$$

> 续见 proofs/imp.adjoint-ff.3.md
