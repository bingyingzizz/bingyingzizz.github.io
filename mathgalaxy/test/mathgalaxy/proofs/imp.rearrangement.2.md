# 用绝对值级数的尾和控制重排误差
`imp.rearrangement` · 推出 · strong 边 · 根 `../`

`def.series` 级数收敛 + `def.absolute-convergence` 绝对收敛 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.complex-triangle` 模长的三角不等式 + `prop.nonnegative-series-finite-subsum` 非负级数的有限子和与重排不变性 → `thm.rearrangement` 重排不变性

令 $K=\max_{1\le j\le M}\sigma^{-1}(j)$。每当 $k\ge K$，重排部分和 $T_k$ 恰含一次原级数的每个前 $M$ 项。由 `prop.complex-triangle`，
$$|T_k-S_M|\le\sum_{\substack{j\le k\\\sigma(j)>M}} |a_{\sigma(j)}|\le\sum_{n>M}|a_n|<\varepsilon/2.$$
故 $|T_k-S|<\varepsilon$，即重排后的和为 $S$。
