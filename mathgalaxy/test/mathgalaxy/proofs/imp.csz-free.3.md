# 按字典序挑单项式，对序数超限归纳
`imp.csz-free` · 推出 · strong 边 · 根 `../`

`def.profinite` 投射有限空间 + `thm.wellordering` 良序定理 + `def.wellorder` 良序集 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-induction` 序数上的超限归纳 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.quotient-topology` 商拓扑 → `thm.csz-free` 整值连续函数群的自由性

- $\lambda = 0$：$S$ 是空集或单点，显然。
- **极限序数。** 紧性给出 $C(S, \mathbb{Z}) = \bigcup_{\mu<\lambda} C(S_{\mu}, \mathbb{Z})$，转移映射单。指标都小于 $\mu$ 的单项式，比它小的单项式指标也都小于 $\mu$，故它属于 $E(S)$ 当且仅当属于 $E(S_{\mu})$。于是 $E(S) = \bigcup E(S_{\mu})$ 线性无关。
- **后继 $\lambda = \mu + 1$。** 令 $S^{\varepsilon} = \{x \in S_{\mu} : (x, \varepsilon) \in S\}$（$\varepsilon = 0,1$），$S' = S^{0} \cap S^{1}$。定义 $\delta f(x) = f(x,1) - f(x,0)$（$x \in S'$）。$S \to S_{\mu}$ 是商映射，故 $\ker \delta = C(S_{\mu}, \mathbb{Z})$。

> 续见 proofs/imp.csz-free.4.md
