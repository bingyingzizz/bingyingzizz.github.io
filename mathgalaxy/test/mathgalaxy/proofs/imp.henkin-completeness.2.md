# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

**化为语句。** 设 $\Gamma$ 是语言 $\mathcal L$ 中的一致公式集。给每个变元 $x$ 配一个不同的新常元 $c_x$，以它替换 $\Gamma$ 中 $x$ 的自由出现，得到语句集 $\Gamma^c$。由 `lem.constants-to-variables`，$\Gamma^c$ 在扩大后的语言中一致。若找到 $\Gamma^c$ 的模型，就令每个变元 $x$ 取 $c_x$ 的解释。闭项总可自由代入，对每个公式中的有限多个自由变元逐个使用代入引理，便知这个赋值使 $\Gamma$ 的公式全部成立。因

> 续见 proofs/imp.henkin-completeness.3.md
