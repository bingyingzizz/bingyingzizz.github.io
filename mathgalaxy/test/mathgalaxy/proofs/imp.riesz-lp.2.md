# 在 σ-有限子集上取表示密度范数的上确界
`imp.riesz-lp` · 推出 · strong 边 · 根 `../`

`thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.finite-integral-positive-set` 有限积分的正值集 σ-有限 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 → `thm.riesz-representation-lp` Riesz 表示定理（Lᵖ 空间）

$$M:=\sup_{E\in\mathcal S}\|g_E\|_q\le\|\Phi\|.$$

取 $\{E_n\}$ 使 $\|g_{E_n}\|_q \to M$，令 $F = \bigcup_n E_n$（仍 σ-有限）。则 $\|g_F\|_q \ge \|g_{E_n}\|_q$ 对一切 $n$ 成立，故 $\|g_F\|_q = M$。

> 续见 proofs/imp.riesz-lp.3.md
