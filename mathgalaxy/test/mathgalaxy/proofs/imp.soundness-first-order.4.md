# 对推导的行数归纳，逐条检验公理与规则
`imp.soundness-first-order` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.assignment-coincidence` 赋值在自由变元上一致 + `lem.semantic-substitution` 代入引理 → `thm.soundness-first-order` 可靠性定理

对末行使用已证断言，得到 $\Gamma\models\varphi$。若 $\Gamma$ 可满足，取使它成立的结构和赋值。假如 $\Gamma$ 同时推出 $\chi$ 和 $\neg\chi$，两者就会在同一结构和赋值下都为真，矛盾。∎
