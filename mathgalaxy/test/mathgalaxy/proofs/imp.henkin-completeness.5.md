# 用 Henkin 见证和闭项模型构造模型
`imp.henkin-completeness` · 推出 · strong 边 · 根 `../`

`def.provability` 可证明性 + `def.satisfaction` 满足关系 + `lem.unique-readability` 唯一可读性 + `thm.soundness-first-order` 可靠性定理 + `thm.deduction-theorem` 演绎定理 + `lem.constants-to-variables` 新常元换为变元 + `lem.semantic-substitution` 代入引理 + `prop.formula-induction` 公式的结构归纳 + `prop.quotient-partition` 等价类与划分 + `lem.zorn` Zorn 引理 → `thm.completeness-first-order` 完备性定理

先看只加入一条的情形。设 $T$ 是一致语句集，新常元 $c$ 不在当前语言中。若加入 $\exists x\,\theta\to\theta[c/x]$ 后不一致，由演绎定理，$T$ 推出这条蕴含式的否定。由命题重言式，$T$ 同时推出 $\exists x\,\theta$ 和 $\neg\theta[c/x]$。对后者用新常元换变元的引理，得到 $T\vdash\forall x\,\neg\theta$。前者就是 $\neg\forall x\,\neg\theta$，两者矛盾，而由同一引理，$T$ 在加入 $c$ 的语言中仍一致。

> 续见 proofs/imp.henkin-completeness.6.md
