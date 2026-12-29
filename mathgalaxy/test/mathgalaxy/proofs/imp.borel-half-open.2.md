# 用二进网格覆盖开集
`imp.borel-half-open` · 推出 · strong 边 · 根 `../`

`def.borel` Borel σ-代数 + `prop.set-class-properties` σ-代数的封闭性与判据 + `prop.generated-classes-minimal` 生成的集合族的最小性 + `def.interval` 区间 + `lem.archimedean` Archimedes 性质 + `prop.at-most-countable-criteria` 至多可数集的判据 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 → `prop.borel-half-open` 实轴的半开区间生成 Borel 族

**开集属于生成的 $\sigma$-代数。** 对每个 $n\ge0$ 考虑格子 $(k2^{-n},(k+1)2^{-n}]$，$k\in\mathbb Z$。每一层格子分割实轴。若 $x$ 在开集 $U$ 中，取 $r>0$ 使 $(x-r,x+r)\subseteq U$，再由 Archimedes 性质取 $n$ 使 $2^{-n}<r$。第 $n$ 层中含 $x$ 的格子长度小于 $r$，因而整个落在 $U$ 中。故 $U$ 是所有包含于 $U$ 的格子之并。这些格子的指标属于可数集 $\mathbb N_0\times\mathbb Z$，所以 $U\in\mathcal M(\mathcal H)$。再由最小性，$\mathfrak B_{\mathbb R}\subseteq\mathcal M(\mathcal H)$。

> 续见 proofs/imp.borel-half-open.3.md
