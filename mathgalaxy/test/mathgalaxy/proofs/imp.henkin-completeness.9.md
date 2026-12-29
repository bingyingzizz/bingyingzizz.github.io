# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

若 $T\vdash\sigma$，则 $T\cup\{\sigma\}$ 一致，否则由演绎定理有 $T\vdash\neg\sigma$，与 $T$ 一致矛盾。由极大性，$\sigma\in T$。若 $\sigma\notin T$，由极大性，$T\cup\{\sigma\}$ 不一致，故 $T\vdash\neg\sigma$，从而 $\neg\sigma\in T$。因此对每个语句，$T$ 恰含它与其否定之一，并且 $T$ 含有它能推出的每个语句。特别地，仅差约束变元改名的两个语句同时属于或不属于 $T$。

> 续见 proofs/imp.henkin-completeness.10.md
