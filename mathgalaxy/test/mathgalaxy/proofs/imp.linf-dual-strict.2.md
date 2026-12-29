# 延拓连续函数上的端点求值
`imp.linf-dual-strict` · 推出 · strong 边 · 根 `../`

`prop.duality-isometry` 对偶等距：范数相等 + `thm.hahn-banach` Hahn–Banach 定理 + `thm.dct` 控制收敛定理 + `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `def.reflexive-space` 自反空间 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `thm.lp-banach` L^p 的完备性 + `prop.complete-subspace` 度量子空间的完备性与闭性 → `ex.linf-dual-strict` 单位区间上 L¹ 不能穷尽 L∞ 的对偶

端点求值 $u\mapsto u(0)$ 范数为一，由 Hahn–Banach 保范延拓为 $L^\infty$ 上的泛函 $\Lambda$。若 $\Lambda=\varphi_g$ 且 $g\in L^1$，取 $u_n(x)=\max(1-nx,0)$。则 $u_n(0)=1$，但 $u_ng\to0$ 几乎处处且 $|u_ng|\le |g|$，故 $\Lambda(u_n)=\int u_ng\to0$，矛盾。

由 σ-有限情形的表示定理，$(L^1)^*=L^\infty$。在这一识别下，$L^1$ 的自然求值映射恰为上述积分嵌入，故不满射。

> 续见 proofs/imp.linf-dual-strict.3.md
