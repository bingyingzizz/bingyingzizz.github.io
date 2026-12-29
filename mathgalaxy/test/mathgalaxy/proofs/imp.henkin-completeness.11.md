# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

设闭项 $s,t$ 等价。先写出 $f(\ldots,s,\ldots)=f(\ldots,s,\ldots)$，只在右边指定位置将 $s$ 换为 $t$，便知两个函数项等价。对关系原子语句逐个位置替换，再用对称性反向替换，可知它是否属于 $T$ 与代表元无关。

> 续见 proofs/imp.henkin-completeness.12.md
