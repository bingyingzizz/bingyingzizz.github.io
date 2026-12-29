# 秩定理取 $r = n = m$ 就是逆映射定理
`imp.derived-inverse-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 → `thm.inverse-function` 逆映射定理

**③ 导数。** 由 $g \circ f = \mathrm{id}$ 与链式法则（`thm.chain-rule-multi`），$Dg(f(x)) \circ Df(x) = I$，取 $x = g(y)$ 即

$$Dg(y) = \bigl( Df(g(y)) \bigr)^{-1}. \qquad \blacksquare$$

> 秩定理在 $r=n=m$ 时给出逆映射定理。反向的证明（`imp.rank-theorem`）使用逆映射定理，因此这里给出的是特例之间的联系，不是独立证明。
