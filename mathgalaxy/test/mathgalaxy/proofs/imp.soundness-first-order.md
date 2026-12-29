# 对推导的行数归纳，逐条检验公理与规则
`imp.soundness-first-order` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `thm.soundness-first-order` 可靠性定理

对推导的行数归纳，证明每行的公式在满足该行所依赖前提的每个结构 $\mathfrak A$ 与赋值 $s$ 下为真。约束变元改名不影响真值，见代入引理，所以把改名后的公式视为同一公式不影响论证。

**公理。** 引用前提的行显然满足要求。在给定的结构和赋值下，命题重言式中的每个命题变元得到所代入公式的真值，所以重言式的代入实例为真。

若 $\forall x\,\psi$ 在 $s$ 下为真，则 $\psi$ 在 $s[x\mapsto t^{\mathfrak A}[s]]$ 下为真。由代入引理，$\psi[t/x]$ 在 $s$ 下为真，第一条量词公理成立。

> 续见 proofs/imp.soundness-first-order.2.md
