# 从零层沿短正合列反向归纳
`imp.finite-filtration-comparison` · 推出 · strong 边 · 根 `../`

`def.filtration` 过滤 + `thm.five-lemma` 五引理 → `prop.finite-filtration-comparison` 有限过滤比较

取共同上界 $b$ 使 $F^bA=F^bB=0$，此处限制态射为同构。若 $F^{p+1}f$ 已为同构，写出 $A,B$ 各自的短正合列
$$0\to F^{p+1}A\to F^pA\to\operatorname{Gr}^p A\to0$$
及由 $f$ 诱导的竖箭头。两端及两侧零对象上的箭头都是同构，故由`thm.five-lemma`知 $F^pf$ 也是同构。归纳至共同下界即得 $f$ 可逆。每层的逆与包含交换，故是 $f^{-1}$ 的限制。
