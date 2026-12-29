# 延拓连续函数上的端点求值
`imp.linf-dual-strict` · 推出 · strong 边 · 根 `../`

`prop.duality-isometry` 对偶等距：范数相等 + `thm.hahn-banach` Hahn–Banach 定理 + `thm.dct` 控制收敛定理 + `thm.riesz-sigma-finite` σ-有限测度空间上的 Lᵖ 对偶表示 + `def.reflexive-space` 自反空间 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `thm.lp-banach` L^p 的完备性 + `prop.complete-subspace` 度量子空间的完备性与闭性 → `ex.linf-dual-strict` 单位区间上 L¹ 不能穷尽 L∞ 的对偶

记嵌入的像为 $M$。由 `thm.lp-banach`，$L^1$ 完备，其等距像 $M$ 也完备。由完备子空间的闭性，$M$ 是闭集。因 $\Lambda\notin M$，有 $d=\operatorname{dist}(\Lambda,M)>0$。同一条件也保证每个元素 $m+c\Lambda$ 的表示唯一。在 $M+\mathbb C\Lambda$ 上令 $T(m+c\Lambda)=c$。当 $c\ne0$ 时，$-m/c\in M$，故 $\|m+c\Lambda\|=|c|\,\|\Lambda-(-m/c)\|\ge |c|d$。当 $c=0$ 时不等式也成立，因而 $T$ 有界，故可延拓到整个 $(L^\infty)^*$。若这个延拓由

> 续见 proofs/imp.linf-dual-strict.4.md
