# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

**真值引理。** 设 $\tau$ 给每个变元指定一个闭项。以 $u^\tau$ 和 $\varphi^\tau$ 记把 $u$ 中的变元、$\varphi$ 中的自由变元 $x$ 换成 $\tau(x)$ 的结果，以 $[\tau]$ 记把 $x$ 送到 $\tau(x)$ 的类的赋值。对项作归纳可知，$u$ 在 $[\tau]$ 下的值就是 $u^\tau$ 的类。再用公式的结构归纳证明，对每个 $\tau$，
$$\mathfrak M\models\varphi[[\tau]]\iff\varphi^\tau\in T.$$
等号原子公式来自 $M$ 中两类相等当且仅当代表项等价，关系原子公

> 续见 proofs/imp.henkin-completeness.14.md
