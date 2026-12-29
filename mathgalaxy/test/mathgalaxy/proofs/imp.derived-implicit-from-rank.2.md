# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

**② 秩定理的坐标。** 在 $U'$ 上用 `cor.rank-theorem`（$r = m$）：存在 $(a,b)$ 附近的 $C^{1}$ 坐标变换 $\varphi$ 与 $0$ 附近的 $C^{1}$ 坐标变换 $\psi$，平移后可设 $\varphi(a,b) = 0$、$\psi(0) = 0$，使

$$\psi \circ F \circ \varphi^{-1}(x_{1}, \ldots, x_{n+m}) = (x_{1}, \ldots, x_{m}).$$

> 续见 proofs/imp.derived-implicit-from-rank.3.md
