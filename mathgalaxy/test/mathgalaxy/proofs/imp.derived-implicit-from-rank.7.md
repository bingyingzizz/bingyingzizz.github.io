# 秩定理的淹没情形 $r = m$ 就是隐函数定理
`imp.derived-implicit-from-rank` · 推出 · strong 边 · 根 `../`

`cor.rank-theorem` 常秩定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.inverse-function` 逆映射定理 + `thm.rank-nullity` 秩-零化度定理 → `thm.implicit-function` 隐函数定理

**⑤ 唯一性与邻域。** $\gamma$ 是同胚，故 $\gamma(T_{1})$ 是 $S \cap \varphi^{-1}(\Phi)$ 中的相对开集：存在开集 $O \subseteq \varphi^{-1}(\Phi)$ 使 $S \cap O = \gamma(T_{1})$。取 $a$ 的开邻域 $V_{2} \subseteq V_{1}$ 与 $b$ 的开邻域 $W$ 使 $V_{2}\times W \subseteq O$，再令 $V := V_{2} \cap g^{-1}(W)$（$g$ 连续，$g(a) = b$，故 $V$ 是 $a$ 的开邻域）。则 $g(V) \subseteq W$。若 $x \in V$、$y \in W$ 满足 $F(x,y) = 0$，则 $(x,y) \in S \cap O = \gamma(T_{1})$，写 $(x,y) = \gamma(t)$，

> 续见 proofs/imp.derived-implicit-from-rank.8.md
