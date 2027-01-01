# 在 σ-有限子集上取表示密度范数的上确界
`imp.riesz-lp` · 推出 · strong 边 · 根 `../`

`thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.finite-integral-positive-set` 有限积分的正值集 σ-有限 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 → `thm.riesz-representation-lp` Riesz 表示定理（Lᵖ 空间）

于是 $|g_{A\setminus F}|^q$ 是积分为零的非负函数，故它几乎处处为零。补零后 $g_A=g_F$ 在整个空间上几乎处处成立。而对 $f \in L^p$，先固定一个可测代表，集合 $A := F \cup \{f \ne 0\}$ 是 σ-有限的，因为 `prop.finite-integral-positive-set` 用于 $|f|^p$，即非零集是模至少为正整数倒数的水平集的可数并，各水平集有有限测度。于是 $\Phi(f) = \int f g_A = \int f g_F$。取 $g = g_F$ 即可。再次用对偶等距性

> 续见 proofs/imp.riesz-lp.5.md
