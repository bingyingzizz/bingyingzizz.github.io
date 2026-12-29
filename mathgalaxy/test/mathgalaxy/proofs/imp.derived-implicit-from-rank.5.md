# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

**④ 解出 $y = g(x)$。** 设 $\pi_{x}, \pi_{y}$ 分别是到前 $n$ 个、后 $m$ 个坐标的投影，$\eta := \pi_{x}\circ\gamma : T_{0} \to \mathbb{R}^{n}$ 是 $C^{1}$ 映射。由 $D\eta(0) = \pi_{x}D\gamma(0)$，它的核向量经 $D\gamma(0)$ 送入 $\ker DF(a,b) \cap (\{0\}\times\mathbb{R}^{m}) = \{0\}$。由前一步的单射性，核向量只能为零，所以 $D\eta(0)$ 是 $\mathbb{R}^{n}$ 到自身的可逆线性映射。由逆映射定理，存在 $0$ 的开邻域 $T_{1} \subseteq T_{0}$ 与 $a$ 的开邻域 $V_{1}$，使 

> 续见 proofs/imp.derived-implicit-from-rank.6.md
