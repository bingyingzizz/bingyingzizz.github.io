# Kan 延拓的泛性质 $\implies$ 余极限与右伴随的刻画
`imp.kan-unifies` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `def.kan-extension` Kan 延拓 + `def.limit` 极限/余极限 + `def.adjunction-unit` 单位与余单位 → `ex.kan-extension` Kan 延拓的两个例子

**（充分性）** 记 $G=F_!1_{\mathcal{C}}$。$F$ 保持延拓，故对 $H=1_{\mathcal{D}}$、$\gamma=1_F$ 有唯一的 $\varepsilon:FG\implies 1_{\mathcal{D}}$ 使
$$(\varepsilon F)\circ(F\alpha)=1_F.$$
这是一个三角恒等式。对另一个，由 $\alpha$ 的自然性有 $(\alpha GF)\circ\alpha=(GF\alpha)\circ\alpha$，于是
$$\bigl((G\varepsilon\circ\alpha G)F\bigr)\circ\alpha=(G\varepsilon F)\circ(GF\alpha)\circ\alpha=G\bigl(\varepsilon F\circ F\alpha\bigr)\circ\alpha=\alpha.$$
由 $(G,\alpha)$ 泛性质中的唯一性，$G\varepsilon\circ\alpha G=1_G$。故 $F\dashv G$，单位为 $\alpha$

> 续见 proofs/imp.kan-unifies.5.md
