# 先取偶置换群，再比较交换化后的两个同态
`imp.abelianization-equalizer` · 推出 · strong 边 · 根 `../`

`prop.abelianization` 交换化 + `prop.permutation-sign` 置换符号的乘法性与换位奇偶性 + `def.equalizer` 等化子 / 余等化子 → `ex.abelianization-equalizer` 交换化不保等化子

由 `prop.permutation-sign`，$\varepsilon$ 是满同态，核为 $A_3=\{e,(123),(132)\}$。同态 $h:H\to S_3$ 满足 $\varepsilon h=0$ 恰好当它的像包含在 $A_3$ 中，这时且仅这时 $h$ 唯一地经包含映射分解。于是得到所说的等化子。$A_3$ 由三循环生成，是三阶循环群，交换化后仍是它自身。

> 续见 proofs/imp.abelianization-equalizer.2.md
