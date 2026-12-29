# 用自同构计数与轨道多项式刻画有限 Galois 扩张
`imp.galois-extension-criteria` · 推出 · strong 边 · 根 `../`

`thm.artin-fixed-field-degree` Artin 不动域定理 + `thm.tower-degree` 有限扩张的塔式次数公式 + `cor.finite-galois-embedding-count` 有限 Galois 扩张的嵌入即自同构 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `def.galois-extension` Galois 扩张 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.embedding-count-separable` 嵌入个数与可分性 + `def.splitting-field` 分裂域 + `def.separable-polynomial` 可分多项式 + `def.separable-element` 可分代数元 → `prop.galois-extension-criteria` 有限 Galois 扩张的等价条件

**从不动域构造可分多项式。** 设 $K^G=F$。取一组有限的 $F$-基 $a_1,\ldots,a_n$，令 $S$ 为各轨道 $Ga_i$ 的并集。每个 $\sigma\in G$ 都置换 $S$，于是多项式
$$f(X)=\prod_{b\in S}(X-b)$$
的每个系数都在 $K^G=F$ 中。集合 $S$ 中同一元素只取一次，故 $f$ 无重根。它的根包含所有基

> 续见 proofs/imp.galois-extension-criteria.5.md
