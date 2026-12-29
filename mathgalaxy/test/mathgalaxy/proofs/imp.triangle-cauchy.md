# 控制尾项并对差应用三角不等式
`imp.triangle-cauchy` · 推出 · strong 边 · 根 `../`

`def.cauchy-null` Cauchy 列与零列 + `thm.rat-ordered-field` ℚ 是有序域 + `thm.triangle` 三角不等式 → `prop.rational-cauchy-classes` 有理 Cauchy 列的有界性与等价关系

取 $N$ 使 $m,n\ge N$ 时 $|x_m-x_n|<1$。于是尾项满足 $|x_n|\le |x_N|+1$，再把这个界同前面有限多项的绝对值取最大即可。

同一列与自身的差是恒为零的零列，交换两列不改变差的绝对值。若 $x\sim y$ 且 $y\sim z$，对任意正有理数 $\varepsilon$，取两个阈值中较大者，此后由三角不等式有 $|x_n-z_n|\le|x_n-y_n|+|y_n-z_n|<\varepsilon/2+\varepsilon/2=\varepsilon$，故 $x\sim z$。
