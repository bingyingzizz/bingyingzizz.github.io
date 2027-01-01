# 用单调的尾部确界夹住数列
`imp.limsup-criterion` · 推出 · strong 边 · 根 `../`

`def.limsup-liminf` 数列的上、下极限 + `def.sequence-limit` 数列极限 + `def.extended-real` 扩充实数 [−∞,+∞] + `def.bound` 界与确界 + `prop.extended-real-complete-order` 扩充实数的确界完备性 → `prop.limsup-criterion` 上下极限与数列收敛

**由确界到数列。** 设上、下极限都等于 $L$。总有 $V_n\le x_n\le U_n$。$L$ 有限时，任给 $\varepsilon>0$，当 $n$ 充分大时 $L-\varepsilon<V_n\le x_n\le U_n<L+\varepsilon$。$L=+\infty$ 时只用 $V_n$ 最终大于任意实数，$L=-\infty$ 时只用 $U_n$ 最终小于任意实数。故 $x_n\to L$。

> 续见 proofs/imp.limsup-criterion.3.md
