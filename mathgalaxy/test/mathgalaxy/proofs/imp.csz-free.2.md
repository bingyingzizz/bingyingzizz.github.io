# 按字典序挑单项式，对序数超限归纳
`imp.csz-free` · 推出 · strong 边 · 根 `../`

`def.profinite` 投射有限空间 + `thm.wellordering` 良序定理 + `def.wellorder` 良序集 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-induction` 序数上的超限归纳 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.quotient-topology` 商拓扑 → `thm.csz-free` 整值连续函数群的自由性

考虑单项式 $e_{i_{1}} e_{i_{2}} \cdots e_{i_{r}}$（$i_{1} > i_{2} > \cdots > i_{r}$，空积为 $1$），按指标列的字典序排列；这是良序（无穷下降列的首指标最终稳定，剥掉后重复，会得到无穷下降的指标列）。令 $E(S)$ 为不属于「严格更小单项式的 $\mathbb{Z}$-张成」的那些单项式。

**张成。** 闭开集由 $e_{i}$ 与 $1 - e_{i}$ 生成，故单项式张成 $C(S, \mathbb{Z})$；沿良序归纳，每个单项式落在 $E(S)$ 的张成里。

**线性无关。** 对 $\lambda$ 超限归纳，同时对一切闭子集 $S \subseteq \{0,1\}^{\lambda}$。

> 续见 proofs/imp.csz-free.3.md
