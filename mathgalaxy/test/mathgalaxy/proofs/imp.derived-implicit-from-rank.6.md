# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

$\eta : T_{1} \to V_{1}$ 是 $C^{1}$ 微分同胚。令 $g := \pi_{y}\circ\gamma\circ\eta^{-1} : V_{1} \to \mathbb{R}^{m}$。则 $g$ 是 $C^{1}$，$g(a) = b$，且 $(x, g(x)) = \gamma(\eta^{-1}(x)) \in S$，即 $F(x, g(x)) = 0$。

> 续见 proofs/imp.derived-implicit-from-rank.7.md
