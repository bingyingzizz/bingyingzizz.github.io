# 延拓连续函数上的端点求值
`imp.linf-dual-strict` · 推出 · strong 边 · 根 `../`

`prop.duality-isometry` 对偶等距：范数相等 + `thm.hahn-banach` Hahn–Banach 定理 + `thm.dct` 控制收敛定理 + `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `def.reflexive-space` 自反空间 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `thm.lp-banach` L^p 的完备性 + `prop.complete-subspace` 度量子空间的完备性与闭性 → `ex.linf-dual-strict` 单位区间上 L¹ 不能穷尽 L∞ 的对偶

等距性见 `prop.duality-isometry`。对连续函数，任何严格小于其模的最大值的非负数都在某个正长度的相对开区间内被超过。于是上确界范数等于本性上确界范数，$C[0,1]$ 等距嵌入 $L^\infty$。

> 续见 proofs/imp.linf-dual-strict.2.md
