# 对推导的行数归纳，逐条检验公理与规则
`imp.soundness-first-order` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `thm.soundness-first-order` 可靠性定理

**规则。** 设某行由 $\psi$ 和 $\psi\to\theta$ 用分离规则得到。满足该行全部前提的结构和赋值也满足前两行各自的前提，由归纳假设前两行都为真，所以 $\theta$ 为真。

设某行 $\forall x\,\psi$ 由 $\psi$ 推广得到，并设 $s$ 使所依赖的前提全部成立。任取 $a\in A$。变元 $x$ 不在这些前提中自由出现，由赋值在自由变元上一致，它们在 $s[x\mapsto a]$ 下仍成立。归纳假设说明 $\psi$ 在 $s[x\mapsto a]$ 下为真。因 $a$ 任意，$\forall x\,\psi$ 在 $s$ 下为真。

> 续见 proofs/imp.soundness-first-order.4.md
