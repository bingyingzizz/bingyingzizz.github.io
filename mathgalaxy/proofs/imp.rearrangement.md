# 绝对收敛 $\implies$ 重排不变
`imp.rearrangement` · 推出 · strong 边 · 根 `../`

`def.absolute-convergence` 绝对收敛 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.complex-triangle` 模长的三角不等式 → `thm.rearrangement` 重排不变性

先设 $b_n\ge0$。非负级数的和是部分和的上确界。重排的任意有限部分和所用原下标有最大值 $J$，由非负性可知该和不超过原级数的第 $J$ 个部分和。取上确界，再对反排列 $\sigma^{-1}$ 做同样的比较，得两个非负级数的和相等（允许为 $+\infty$）。取 $b_n=|a_n|$，可知重排后仍绝对收敛。

> 续见 proofs/imp.rearrangement.2.md
