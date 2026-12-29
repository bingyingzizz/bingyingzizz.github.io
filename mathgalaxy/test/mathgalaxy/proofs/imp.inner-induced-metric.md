# 展开平方并应用 Cauchy–Schwarz 不等式
`imp.inner-induced-metric` · 推出 · strong 边 · 根 `../`

`def.inner-product` 内积 + `def.induced-norm` 诱导范数与距离 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `def.norm` 范数 + `def.metric-space` 距离空间 → `prop.inner-induced-metric` 内积诱导范数与距离

正定性给出 $\|v\|\ge0$，等号当且仅当 $v=0$。由 $\langle cv,cv\rangle=|c|^2\langle v,v\rangle$ 得绝对齐次性。再由 $\|u+v\|^2=\|u\|^2+2\operatorname{Re}\langle u,v\rangle+\|v\|^2$ 和 Cauchy–Schwarz 不等式 $\operatorname{Re}\langle u,v\rangle\le|\langle u,v\rangle|\le\|u\|\,\|v\|$，得 $\|u+v\|^2\le(\|u\|+\|v\|)^2$，这就是三角不等式。因此 $d$ 非负且恰在两点重合时为零，由 $\|-w\|=\|w\|$ 得对称性，对 $u-w=(u-v)+(v-w)$ 应用三角不等式即得距离的三角不等式。
