# 用 Schur 引理和双中心化子定理实现坐标投影
`imp.partition` · 推出 · strong 边 · 根 `../`

`thm.burnside-surjectivity` 半单表示的双中心化子定理 + `thm.schur-lemma` Schur 引理 + `def.direct-sum-representation` 表示的直和 + `prop.unital-representation-module` 含幺表示与左模的对应 → `prop.partition-of-unity` 不可约表示的坐标投影

$A'=\operatorname{End}_A(V)$ 中的元素按分块是一族 $A$-线性映射 $h_{jk}:V_k\to V_j$。由 Schur 引理，非零的 $h_{jk}$ 是同构，而 $j\ne k$ 时 $V_j\not\cong V_k$，故 $h_{jk}=0$。所以 $A'$ 保持每个 $V_i$，从而与每个 $e_i$ 交换，即 $e_i\in A''=\operatorname{End}_{A'}(V)$。

由半单表示的双中心化子定理，存在 $a_i\in A$ 在 $V$ 上的作用等于 $e_i$。$e_i$ 在 $V_j$ 上是 $\delta_{ij}\operatorname{id}$，故 $\theta_j(a_i)=\delta_{ij}\operatorname{id}_{V_j}$。

> 结论：对有限个两两不同构的有限维不可约含幺表示 $(V_j,\theta_j)$，存在 $a_i\in A$ 使 $\theta_j(a_i)=\delta_{ij}\operatorname{id}_{V_j}$。
