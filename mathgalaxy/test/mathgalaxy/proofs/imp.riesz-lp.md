# 在 σ-有限子集上取表示密度范数的上确界
`imp.riesz-lp` · 推出 · strong 边 · 根 `../`

`thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `prop.duality-isometry` 对偶等距：范数相等 + `prop.finite-integral-positive-set` 有限积分的正值集 σ-有限 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 → `thm.riesz-representation-lp` Riesz 表示定理（Lᵖ 空间）

固定 $\Phi\in(L^p)^*$，其中 $1<p<\infty$，故 $q<\infty$。对每个 σ-有限集 $E \subseteq X$，把泛函限制到在 $E$ 外补零的函数上。由 `thm.riesz-sigma-finite` 得 a.e. 唯一的 $g_E \in L^q(E)$ 使 $\Phi(f) = \int f g_E$ 对一切 $f \in L^p(E)$ 成立，且 $\|g_E\|_q \le \|\Phi\|$。

若 $F \supseteq E$ 也 σ-有限，则 $g_F = g_E$ a.e. 于 $E$，因而 $\|g_F\|_q \ge \|g_E\|_q$。

记 $\mathcal S$ 为 $X$ 的所有 σ-有限可测子集组成的族，令

> 续见 proofs/imp.riesz-lp.2.md
