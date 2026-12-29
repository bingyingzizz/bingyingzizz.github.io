# 延拓连续函数上的端点求值
`imp.linf-dual-strict` · 推出 · strong 边 · 根 `../`

`prop.duality-isometry` 对偶等距：范数相等 + `thm.hahn-banach` Hahn–Banach 定理 + `thm.dct` 控制收敛定理 + `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `def.reflexive-space` 自反空间 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `thm.lp-banach` L^p 的完备性 + `prop.complete-subspace` 度量子空间的完备性与闭性 → `ex.linf-dual-strict` 单位区间上 L¹ 不能穷尽 L∞ 的对偶

某个 $h\in L^\infty$ 的自然求值给出，则对每个 $g\in L^1$ 有 $\int gh=0$，由对偶等距性得 $h=0$。这与 $T(\Lambda)=1$ 矛盾，故 $L^\infty$ 也不自反。
