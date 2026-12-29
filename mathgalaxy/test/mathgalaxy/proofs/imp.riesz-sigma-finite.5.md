# 由示性函数构造复测度，再沿递增覆盖拼接密度
`imp.riesz-sigma-finite` · 推出 · strong 边 · 根 `../`

`thm.rn-complex` 复测度的 Radon–Nikodym + `prop.lebesgue-decomposition-restriction` Lebesgue 分解的限制公式与唯一性 + `prop.bounded-functional-gives-lq` 积分泛函的有界性判据 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `prop.measure-finiteness` 有限、σ-有限与半有限的关系 + `prop.measure-basic` 测度的基本性质 + `thm.mct` 单调收敛定理 + `thm.dct` 控制收敛定理 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 → `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示

**再设 $\mu$ 为 σ-有限。** 取 $E_n\uparrow X$，各 $\mu(E_n)<\infty$。在 $E_n$ 外补零，把 $L^p(E_n)$ 等距嵌入 $L^p(X)$。由有限情形，相应限制泛函有密度 $g_n$，$\|g_n\|_q\le\|\Phi\|$。当 $m>n$ 时，$g_m$ 在 $E_n$ 上也表示这一限制，由唯一性与 $g_n$ 几乎处处相

> 续见 proofs/imp.riesz-sigma-finite.6.md
