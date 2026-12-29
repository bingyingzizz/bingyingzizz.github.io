# 秩定理取 $r = n = m$ 就是逆映射定理
`imp.derived-inverse-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 → `thm.inverse-function` 逆映射定理

**② 代入 $r = n = m$。** 此时标准形没有多余的零分量。在 $a$ 附近使用相应的局部坐标，

$$\psi\circ f\circ\varphi^{-1}=\mathrm{id}\qquad\Longrightarrow\qquad f=\psi^{-1}\circ\varphi.$$

两个坐标变换都是微分同胚，所以 $f$ 局部是微分同胚：存在开邻域 $V \ni a$ 与 $W \ni f(a)$ 使 $f|_{V} : V \to W$ 是双射，且 $g := (f|_{V})^{-1} = \varphi^{-1} \circ \psi$ 也是 $C^{1}$（两个 $C^{1}$ 坐标变换的复合）。若 $f$ 为 $C^k$，常秩定理的坐标变换也可取 $C^k$，故逆映射保持同阶光滑性。

> 续见 proofs/imp.derived-inverse-from-rank.3.md
