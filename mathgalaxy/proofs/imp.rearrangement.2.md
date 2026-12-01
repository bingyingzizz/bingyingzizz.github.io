# 绝对收敛 $\implies$ 重排不变
`imp.rearrangement` · 推出 · strong 边 · 根 `../`

`def.absolute-convergence` 绝对收敛 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.complex-triangle` 模长的三角不等式 → `thm.rearrangement` 重排不变性

由绝对收敛蕴含收敛，记原和为 $S$，原部分和为 $S_M$。给定 $\varepsilon>0$，取 $M$ 使 $\sum_{n>M}|a_n|<\varepsilon$。因 $\sigma$ 为双射，存在 $K$ 使 $\{1,\ldots,M\}\subseteq\sigma(\{1,\ldots,K\})$。当 $k\ge K$ 时，重排部分和与 $S_M$ 的差是有限个原尾项之和，由有限三角不等式，其模小于 $\varepsilon$。对从原下标 $M+1$ 开始的尾级数应用绝对收敛不等式，得到 $|S-S_M|\le\sum_{n>M}|a_n|<\varepsilon$。故重排部分和与 $S$ 的距离小于 $2\varepsilon$，从而趋于 $S$。∎

> 绝对值级数的非负项比较控制任意有限尾项。
