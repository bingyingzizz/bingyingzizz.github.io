# 由柱集验证两向包含
`imp.borel-product` · 推出 · strong 边 · 根 `../`

`def.product-sigma` 积 σ-代数 + `def.borel` Borel σ-代数 + `def.product-topology` 积拓扑 + `prop.metric-countability` 度量空间的三种可数性 + `prop.product-sigma-base` 积 σ-代数的生成基 → `cor.borel-product` 可数积的 Borel 代数

因逆像保补与可数并，投影下每个 Borel 集的逆像都在积空间的 Borel 代数中。于是由这些柱集生成的 $\sigma$代数 $\bigotimes_{j}\mathfrak{B}_{X_{j}} \subseteq \mathfrak{B}_{X}$ ✓。
- **$\supseteq$**：各因子可分且可度量，由 `prop.metric-countability` 各取可数基。所有单坐标基开集的逆像组成可数族，它的有限交仍只有至多可数种，因为每个有限交可用一列有限长的自然数编码。
  $X$ 的基本开集形如 $\bigcap_{j \in F}\pi_{j}^{-1}(U_{j})$（$F$ 有限、$U_{j}$ 取基元素）；每个 $\pi_{j}^{-1}(U_{j}) \in \bigotimes_{j}\mathfrak{B}_{X_{j}}$，有限交仍在其中，而**开集是基本开集之并**、基又可数 $\implies$ 一切开

> 续见 proofs/imp.borel-product.3.md
