# 把函子在态射集上的作用化为与单位的后复合
`imp.adjoint-ff` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjunction-unit` 单位与余单位 + `def.ff-faithful` 忠实 / 满 / 全忠实 → `prop.adjoint-full-faithful` 全忠实与单位

对 $G$ 的断言在相反范畴上得到。由 `prop.adjunction-opposite`，$G^{\mathrm{op}}\dashv F^{\mathrm{op}}$，它在 $Y$ 处的单位分量是原余单位分量的相反态射 $\varepsilon_Y^{\mathrm{op}}$。把已证的结论用于这个伴随，$G^{\mathrm{op}}$ 全忠实 $\iff$ 每个 $\varepsilon_Y^{\mathrm{op}}$ 可逆。取相反范畴不改变全忠实性与可逆性，故 $G$ 全忠实 $\iff$ $\varepsilon$ 是自然同构。∎

> 判断一个伴随函子是否全忠实，本要对每一对对象检查 Hom 集上的映射是否为双射。等价的判据只需检查单位或余单位的每个分量是否可逆。
