# 由泛箭头的唯一分解定义函子
`imp.adjunction-universal-arrows` · 推出 · strong 边 · 根 `../`

`def.universal-arrow` 泛箭头 + `prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.adjunction-opposite` 伴随的对偶 + `def.adjoint` 伴随函子 + `def.adjunction-unit` 单位与余单位 → `prop.adjunction-universal-arrows` 泛箭头与伴随

若 $F\dashv G$，由 `prop.adjunction-opposite`，$G^{\mathrm{op}}\dashv F^{\mathrm{op}}$ 的单位分量为 $\varepsilon_Y^{\mathrm{op}}$，对它使用第 1 条即得余单位的断言。若已给定一族 $(R_Y,\varepsilon_Y)$，对 $F^{\mathrm{op}}$ 使用第 2 条，得到唯一的函子 $\mathcal D^{\mathrm{op}}\to\mathcal C^{\mathrm{op}}$，它在对象上取 $Y\mapsto R_Y$，左伴随于 $F^{\mathrm{op}}$，单位分量为 $\varepsilon_Y^{\mathrm{op}}$。把它写成 $G^{\mathrm{op}}$，再由同一命题得 $F\dashv G$，余单位为 $\varepsilon$。∎
