# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

**项模型。** 在闭项上规定 $s\sim t$ 当且仅当 $(s=t)\in T$。自反性来自等词公理。由 $s=t$ 和 $s=s$，对公式 $x=s$ 作等词替换得到 $t=s$。由 $s=t$ 和 $t=u$，对公式 $s=x$ 作替换得到 $s=u$。所以 $\sim$ 是等价关系。

> 续见 proofs/imp.henkin-completeness.11.md
