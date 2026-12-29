# 插入短区间的端点后逐段控制变差
`imp.ac-subset-bv` · 推出 · strong 边 · 根 `../`

`def.ac-function` 绝对连续函数 + `def.bounded-variation` 有界变差函数 → `lem.ac-subset-bv` 绝对连续蕴含有界变差

若 $a=b$，区间变差为零。否则取 $\varepsilon=1$ 对应的 $\delta>0$，将 $[a,b]$ 分成 $N$ 个长度小于 $\delta$ 的小段。给任意分割补入这些分段端点，由三角不等式，变差和不会减小。每段内细分所得的开区间两两不交，总长度小于 $\delta$，故增量的模之和小于 $1$。于是原分割变差和不超过 $N$，取上确界即得。
