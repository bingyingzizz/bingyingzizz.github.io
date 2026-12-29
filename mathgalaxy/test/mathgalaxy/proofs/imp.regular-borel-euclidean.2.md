# 先在闭立方体中夹逼，再按可数覆盖分配误差
`imp.regular-borel-euclidean` · 推出 · strong 边 · 根 `../`

`def.regular-measure` 正则 Borel 测度 + `def.sigma-finite-measure` σ-有限测度 + `prop.measure-basic` 测度的基本性质 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.borel` Borel σ-代数 + `def.sigma-algebra` σ-代数 → `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则

相对开集有此性质。若补集非空，取到补集距离至少 $1/k$ 的点，它们组成递增穷尽该开集的相对闭集，由下连续性及 $\nu(Q)<\infty$ 即可。补集为空时直接取 $Q$。取相对补交换内外逼近，误差不变。对可数并 $\bigcup_i A_i$，各取误差小于 $\eta 2^{-i-1}$ 的 $K_i,V_i$。取 $V=\bigcup_i V_i$，则 $\nu(V\setminus\bigcup_i K_i)\le\eta/2$。由下连续性及有限性，可截取前有限个 $K_i$ 的并使总误差小于 $\eta$。故这族集合是包含相对开集的 $\sigma$ 代数，因此包含相对 Borel 族。

> 续见 proofs/imp.regular-borel-euclidean.3.md
