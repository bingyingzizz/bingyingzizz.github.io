# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

**加入见证。** 从一致语句集 $T_0$ 开始。每轮考虑当前语言中尚未处理的全部存在语句。对每个这样的语句 $\chi=\exists x\,\theta$，取一个新常元 $c_\chi$，不同的 $\chi$ 对应不同的常元，并加入语句
$$\chi\to\theta[c_\chi/x].$$
这里以整个符号串 $\chi$ 作下标，由唯一可读性，$\chi$ 确定变元 $x$ 和公式 $\theta$。仅差约束变元改名的两个存在语句也各取一个常元。

> 续见 proofs/imp.henkin-completeness.5.md
