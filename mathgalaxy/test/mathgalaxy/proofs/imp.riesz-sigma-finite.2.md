# 由示性函数构造复测度，再沿递增覆盖拼接密度
`imp.riesz-sigma-finite` · 推出 · strong 边 · 根 `../`

`thm.rn-complex` 复测度的 Radon–Nikodym + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `prop.bounded-functional-gives-lq` 积分泛函的有界性判据 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `prop.measure-finiteness` 有限、σ-有限与半有限的关系 + `prop.measure-basic` 测度的基本性质 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 → `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示

不交性，
$$\sum_{j\le n}|\nu(E_j)|=\left|\Phi\left(\sum_{j\le n}c_j\mathbf1_{E_j}\right)\right|\le\|\Phi\|\mu(E)^{1/p}.$$
因此 $\nu$ 是复测度。若 $\mu(E)=0$，则 $\mathbf1_E$ 代表零元，故 $\nu(E)=0$。

> 续见 proofs/imp.riesz-sigma-finite.3.md
