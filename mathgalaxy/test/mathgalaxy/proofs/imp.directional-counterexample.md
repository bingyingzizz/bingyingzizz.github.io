# 比较直线与四次曲线上的取值
`imp.directional-counterexample` · 推出 · strong 边 · 根 `../`

`def.directional-derivative` 方向导数 + `def.metric-continuity` 度量空间的连续 → `ex.zero-directional-discontinuous` 方向导数全为零但不连续

按方向导数的定义，固定方向 $(a,b)$。若 $b=0$，差商恒为零；否则 $f(ta,tb)/t=t^2a^4b/(t^6a^8+b^2)\to0$。但任意小的原点邻域中都有 $(x,x^4)$ 满足 $x\ne0$，此时函数值为 $1/2$，故不连续。
