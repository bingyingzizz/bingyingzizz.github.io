# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

设 $\varphi$ 的值域含开集 $\Phi \ni 0$，$\varphi^{-1}$ 在 $\Phi$ 上有定义。对 $p \in \varphi^{-1}(\Phi)$：$F(p) = 0 \iff \psi(F(p)) = 0 \iff \varphi(p)$ 的前 $m$ 个坐标为 $0$。所以水平集 $S := \{F = 0\}$ 满足

$$S \cap \varphi^{-1}(\Phi) = \gamma(T_{0}),\qquad \gamma(t) := \varphi^{-1}(0, t),\quad T_{0} := \{\,t \in \mathbb{R}^{n} : (0, t) \in \Phi\,\}.$$

$\gamma$ 是 $T_{0}$ 到 $S \cap \varphi^{-1}(\Phi)$ 的 $C^{1}$ 同胚（逆是取 $\varphi$ 的后 $n$ 个坐标）。

> 续见 proofs/imp.derived-implicit-from-rank.4.md
