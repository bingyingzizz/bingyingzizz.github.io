# 在逼近变差上确界的分割末尾添一点
`imp.variation-append-point` · 推出 · strong 边 · 根 `../`

`def.bounded-variation` 有界变差函数 → `lem.variation-monotone` T_F ± F 递增

设 $x<y$，选以 $x$ 为终点、变差和大于 $T_F(x)-\varepsilon$ 的分割，再添入 $y$。于是 $T_F(y)\ge T_F(x)-\varepsilon+|F(y)-F(x)|$。令 $\varepsilon\downarrow0$，分别以 $\pm(F(y)-F(x))$ 代替绝对值作为下界即得。
