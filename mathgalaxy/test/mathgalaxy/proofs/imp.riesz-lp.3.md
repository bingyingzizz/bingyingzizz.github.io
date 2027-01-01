# 在 σ-有限子集上取表示密度范数的上确界
`imp.riesz-lp` · 推出 · strong 边 · 根 `../`

`thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.finite-integral-positive-set` 有限积分的正值集 σ-有限 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 → `thm.riesz-representation-lp` Riesz 表示定理（Lᵖ 空间）

选取可测代表并在各自定义集外延拓为零。以下每次只比较一对限制，允许例外零集随所比较的集合而变。若 $A\supseteq F$ 也 σ-有限，则限制的唯一性给出 $g_A=g_F$ 于 $F$ 上几乎处处成立，且 $g_A=g_{A\setminus F}$ 于 $A\setminus F$ 上几乎处处成立。因此

$$\int |g_F|^q + \int |g_{A \setminus F}|^q = \int |g_A|^q \le M^q = \int |g_F|^q$$

> 续见 proofs/imp.riesz-lp.4.md
