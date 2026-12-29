# Kan 延拓的泛性质 $\implies$ 余极限与右伴随的刻画
`imp.kan-unifies` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `def.kan-extension` Kan 延拓 + `def.limit` 极限/余极限 + `def.adjunction-unit` 单位与余单位 → `ex.kan-extension` Kan 延拓的两个例子

**(1)** $\mathcal{C}^{\mathbf 1}\cong\mathcal{C}$，预复合 $p^*$ 就是常图函子 $\Delta$。左 Kan 延拓的泛性质对 $G:\mathbf 1\to\mathcal{C}$ 说
$$\operatorname{Hom}_{\mathcal{C}}\bigl((p_{!}D)(\ast),\ G(\ast)\bigr) \;\cong\; \operatorname{Hom}_{\mathcal{C}^{I}}\bigl(D,\ \Delta G(\ast)\bigr),$$
自然于 $G(\ast)$，这正是「$(p_!D)(\ast)$ 是 $D$ 的余极限」。

> 续见 proofs/imp.kan-unifies.2.md
