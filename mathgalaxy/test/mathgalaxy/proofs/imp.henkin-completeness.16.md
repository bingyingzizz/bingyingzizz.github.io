# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

若 $\forall x\,\psi'\in T$，由第一条量词公理，每个 $\psi'[r/x]$ 都属于 $T$。若 $\forall x\,\psi'\notin T$，则 $\exists x\,\neg\psi'\in T$。否则 $\forall x\,\neg\neg\psi'\in T$，将它实例化，消去双重否定，再推广便得到 $\forall x\,\psi'$，前提都是语句，所以推广合法，这与假设矛盾。相应的见证语句给出新常元 $c$，使 $\neg\psi'[c/x]\in T$，故 $\psi'[c/x]\notin T$。于是全称情形成立。

> 续见 proofs/imp.henkin-completeness.17.md
