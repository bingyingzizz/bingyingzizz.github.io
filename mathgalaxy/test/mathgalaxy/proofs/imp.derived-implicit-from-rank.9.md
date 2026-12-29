# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

**⑥ 导数。** $(x, g(x)) \in \varphi^{-1}(\Phi) \subseteq U'$，所以 $D_{y}F(x, g(x))$ 可逆。把 $F(x, g(x)) \equiv 0$ 对 $x$ 求导（链式法则）：$D_{x}F + D_{y}F \cdot Dg = 0$，即 $Dg = -(D_{y}F)^{-1}D_{x}F$。$\blacksquare$

> 直接证明对 $\Phi(x,y) = (x, F(x,y))$ 应用逆映射定理（见 `imp.implicit-function`）。从秩定理的淹没情形出发也可得到隐函数定理，但还需用逆映射定理得到所需的图像表示。
