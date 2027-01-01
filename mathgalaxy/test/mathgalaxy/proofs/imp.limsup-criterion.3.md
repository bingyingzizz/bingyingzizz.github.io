# 用单调的尾部确界夹住数列
`imp.limsup-criterion` · 推出 · strong 边 · 根 `../`

`def.limsup-liminf` 数列的上、下极限 + `def.sequence-limit` 数列极限 + `def.extended-real` 扩充实数 [−∞,+∞] + `def.bound` 界与确界 + `prop.extended-real-complete-order` 扩充实数的确界完备性 → `prop.limsup-criterion` 上下极限与数列收敛

**由数列到确界。** 设 $x_n\to L$。若 $L$ 有限，任给 $\varepsilon>0$，存在 $N$ 使尾集 $\{x_k:k\ge N\}$ 含于 $[L-\varepsilon,L+\varepsilon]$，故
$$L-\varepsilon\le V_N\le\liminf x_n\le\limsup x_n\le U_N\le L+\varepsilon.$$
由 $\varepsilon$ 的任意性，上、下极限都等于 $L$。若 $L=+\infty$，则任给实数 $M$，存在 $N$ 使 $V_N\ge M$，故 $\limsup x_n\ge\liminf x_n\ge M$，二者都是 $+\infty$。若 $L=-\infty$，对 $-x_n$ 应用此结论。
