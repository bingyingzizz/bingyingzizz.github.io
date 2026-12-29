# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

**③ 切空间。** $F \circ \gamma \equiv 0$，由链式法则（`thm.chain-rule-multi`），$DF(a,b)\,D\gamma(0) = 0$。$D\gamma(0)$ 单射（$D\varphi^{-1}(0)$ 可逆），像是 $n$ 维的；而 $\dim\ker DF(a,b) = (n+m) - m = n$，所以 $D\gamma(0)$ 的像恰是 $\ker DF(a,b)$。又若 $(0, w) \in \ker DF(a,b)$，则 $D_{y}F(a,b)\,w = 0$，$D_{y}F(a,b)$ 可逆，故 $w = 0$：$\ker DF(a,b)$ 与 $\{0\}\times\mathbb{R}^{m}$ 只交于 $0$。

> 续见 proofs/imp.derived-implicit-from-rank.5.md
