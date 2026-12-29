# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

对 $\forall x\,\psi$，以 $\psi'$ 记把 $\psi$ 中 $x$ 以外的自由变元 $y$ 换成 $\tau(y)$ 的结果，于是 $(\forall x\,\psi)^\tau=\forall x\,\psi'$。$M$ 的每个元素都是某个闭项 $r$ 的类，而把 $\tau$ 在 $x$ 处的值改为 $r$ 后，代入结果为 $\psi'[r/x]$。由归纳假设，$\mathfrak M\models\forall x\,\psi[[\tau]]$ 当且仅当每个闭项 $r$ 都使 $\psi'[r/x]\in T$。

> 续见 proofs/imp.henkin-completeness.16.md
