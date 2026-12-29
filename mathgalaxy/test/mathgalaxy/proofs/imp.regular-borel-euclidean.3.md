# 先在闭立方体中夹逼，再按可数覆盖分配误差
`imp.regular-borel-euclidean` · 推出 · strong 边 · 根 `../`

`def.regular-measure` 正则 Borel 测度 + `def.sigma-finite-measure` σ-有限测度 + `prop.measure-basic` 测度的基本性质 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.borel` Borel σ-代数 + `def.sigma-algebra` σ-代数 → `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则

对 $E\cap Q_j$ 在 $Q_{j+1}$ 中作上述逼近，误差取 $\varepsilon 2^{-j-1}$。内闭集 $K_j$ 本身紧，外开集再交 $Q_{j+1}$ 的内部得到全空间中的开集 $U_j$，仍覆盖 $E\cap Q_j$。于是 $U=\bigcup_j U_j$ 覆盖 $E$ 且 $\nu(U\setminus E)<\varepsilon$。又 $\nu(E\cap Q_j)\uparrow\nu(E)$，而 $\nu((E\cap Q_j)\setminus K_j)\to0$，故 $\nu(K_j)\to\nu(E)$，无穷时也成立。
