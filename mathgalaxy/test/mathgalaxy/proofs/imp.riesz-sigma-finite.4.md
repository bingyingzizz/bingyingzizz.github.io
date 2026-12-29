# 由示性函数构造复测度，再沿递增覆盖拼接密度
`imp.riesz-sigma-finite` · 推出 · strong 边 · 根 `../`

`thm.rn-complex` 复测度的 Radon–Nikodym + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `prop.bounded-functional-gives-lq` 积分泛函的有界性判据 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `prop.measure-finiteness` 有限、σ-有限与半有限的关系 + `prop.measure-basic` 测度的基本性质 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 → `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示

单函数有界，乘积可积。由积分泛函的有界性判据得 $g\in L^q$。积分配对有界，故由简单函数的稠密性，表示式对一切 $f\in L^p$ 成立。由对偶等距性，密度唯一且 $\|g\|_q=\|\Phi\|$，包括 $q=\infty$，因为有限测度半有限。

> 续见 proofs/imp.riesz-sigma-finite.5.md
