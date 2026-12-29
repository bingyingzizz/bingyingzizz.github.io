# 零与无穷及端点分支，内点指数归一化后用 Young 不等式
`imp.holder` · 推出 · strong 边 · 根 `../`

`lem.young-inequality` Young 不等式 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `prop.essential-bound` 本性上确界本身也是几乎处处上界 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `thm.holder` Hölder 不等式

先处理零范数。若 $p<\infty$ 且 $\|f\|_p=0$，非负函数 $|f|^p$ 的积分为零，由 `prop.integral-zero-iff` 知 $f$ 几乎处处为零；若 $p=\infty$ 且 $\|f\|_\infty=0$，由 `prop.essential-bound` 取本性上界 $M=0$，也有 $f$ 几乎处处为零。若 $g$ 的相应范数为零，按有限或无穷指数同理。任一因子的范数为零时，$fg$ 几乎处处为零，不论另一因子的范数是否为无穷，按约定两边均为零。若两因子均非零而至少一个为无穷，右端为无穷，不等式成立。

> 续见 proofs/imp.holder.2.md
