# 积分估值与绕数的整数性
`imp.winding-components` · 推出 · strong 边 · 根 `../`

`prop.winding-integral` 绕数的积分表示 + `def.contour-integral` 复围道积分 + `def.winding-number` 绕数 + `def.connected` 连通与连通分量 + `thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.evt` 最值定理 → `prop.winding-components` 绕数在补集分支上恒定

令曲线长为 $L$。取曲线外一点 $a$，由最值定理 $d=\min_t|\gamma(t)-a|>0$。若 $|b-a|<d/2$，两积分核之差的模至多为 $2|a-b|/d^2$。沿参数积分得 $|n(\gamma,a)-n(\gamma,b)|\le L|a-b|/(\pi d^2)$。故绕数连续且取整数值，在每个连通分支上恒定，否则某个值的原像和其补集给出分离。又 $|n(\gamma,a)|\le L/(2\pi d)$，当 $|a|\to\infty$ 时 $d\to\infty$，故无界分支上的常数为零。对正向简单闭曲线，在内部用 Cauchy 积分公式取常函数一即得绕数为一。
