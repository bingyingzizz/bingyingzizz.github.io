# 幂差分解与正性
`imp.nonnegative-power-monotone` · 推出 · strong 边 · 根 `../`

`def.power` 整数幂 + `prop.power-rules` 指数律与幂的单调性 + `prop.order-rules` 序与四则运算 → `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增

对于 $0\le u<v$，用分配律和整数指数律逐项消去得

$$v^n-u^n=(v-u)\sum_{j=0}^{n-1}v^{n-1-j}u^j.$$

因 $v>0$，首项 $v^{n-1}>0$（$n=1$ 时为 $1$）；其余项均非负。因此和为正，乘上 $v-u>0$ 即得 $u^n<v^n$。幂映射在非负元素中单射，故非负根至多一个；零的正整数幂为零，所以正元素的根若存在就为正。
