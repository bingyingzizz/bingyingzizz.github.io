# 由示性函数构造复测度，再沿递增覆盖拼接密度
`imp.riesz-sigma-finite` · 推出 · strong 边 · 根 `../`

`thm.rn-complex` 复测度的 Radon–Nikodym + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `prop.bounded-functional-gives-lq` 积分泛函的有界性判据 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `prop.measure-finiteness` 有限、σ-有限与半有限的关系 + `prop.measure-basic` 测度的基本性质 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 → `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示

**先设 $\mu(X)<\infty$。** 令 $\nu(E)=\Phi(\mathbf1_E)$。空集取零。对 $E=\bigsqcup_j E_j$，示性函数部分和与 $\mathbf1_E$ 的 $L^p$ 距离为 $\mu(\bigsqcup_{j>n}E_j)^{1/p}\to0$，故 $\nu(E)=\sum_j\nu(E_j)$。还须验证绝对收敛。各取模为一的 $c_j$ 使 $c_j\nu(E_j)=|\nu(E_j)|$。由

> 续见 proofs/imp.riesz-sigma-finite.2.md
