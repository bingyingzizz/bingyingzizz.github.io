# 限制到单侧，再取两个半径的较小者
`imp.two-sided-limit` · 推出 · strong 边 · 根 `../`

`def.function-limit` 函数极限 + `def.function-limit-onesided` 单侧极限 → `prop.two-sided-limit` 双侧极限的单侧判据

双侧极限定义中的半径限制到任一侧都有效。反过来，对同一个 $\varepsilon>0$，取左右两侧相应半径的较小者 $\delta$。若 $x\in D$ 且 $0<|x-x_0|<\delta$，则 $x$ 属于两侧之一，故 $|f(x)-L|<\varepsilon$。
