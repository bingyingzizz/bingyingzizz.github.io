# 用绝对值级数的尾和控制重排误差
`imp.rearrangement` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `def.absolute-convergence` 绝对收敛 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.complex-triangle` 模长的三角不等式 + `prop.nonnegative-series-finite-subsum` 非负级数的有限子和与重排不变性 → `thm.rearrangement` 重排不变性

按 `def.absolute-convergence`，$\sum |a_n|$ 收敛。由 `prop.nonnegative-series-finite-subsum`，由于 $\sigma$ 单射，每个重排后的绝对值部分和是原绝对值级数的有限子和，不超过原绝对值级数的和。由 `def.series` 中非负级数的上确界表示，重排后的级数仍绝对收敛。

由 `thm.absolute-implies-convergent`，原级数有和 $S$。给定 $\varepsilon>0$，取 $M$ 使 $\sum_{n>M}|a_n|<\varepsilon/2$。记 $S_M=\sum_{n=1}^M a_n$，对尾级数用同一条定理得 $|S-S_M|<\varepsilon/2$。

> 续见 proofs/imp.rearrangement.2.md
