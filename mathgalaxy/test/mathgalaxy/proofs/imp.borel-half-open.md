# 用二进网格覆盖开集
`imp.borel-half-open` · 推出 · strong 边 · 根 `../`

`def.borel` Borel σ-代数 + `prop.set-class-properties` σ-代数的封闭性与判据 + `prop.generated-classes-minimal` 生成的集合族的最小性 + `def.interval` 区间 + `lem.archimedean` Archimedes 性质 + `prop.at-most-countable-criteria` 至多可数集的判据 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 → `prop.borel-half-open` 实轴的半开区间生成 Borel 族

记 $\mathcal H$ 为所有有界半开区间 $(a,b]$ 组成的集族。

**生成的 $\sigma$-代数含于 Borel 族。** 有 $(a,b]=(a,+\infty)\cap(-\infty,b]$，两条射线分别是开集和闭集。由 `prop.set-class-properties`，$\sigma$-代数对交封闭，故半开区间是 Borel 集。由 `prop.generated-classes-minimal` 中的最小性，$\mathcal M(\mathcal H)\subseteq\mathfrak B_{\mathbb R}$。

> 续见 proofs/imp.borel-half-open.2.md
