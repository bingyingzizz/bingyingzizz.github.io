# 检验差与乘积的封闭性
`dep.ringhom-ideal` · 推出 · strong 边 · 根 `../`

`def.ring-hom` 环同态 + `def.ideal` 理想 + `def.ring` 环 → `prop.ring-kernel-image` 环同态的核与像

加法性给出 $f(0)=f(0)+f(0)$，故 $f(0)=0$，进而 $f(x-y)=f(x)-f(y)$。核含零且对减法封闭，因而也对取负和加法封闭，因为 $-x=0-x$ 且 $x+y=x-(-y)$。若 $x$ 在核中，则任意 $a\in R$ 都满足 $f(ax)=f(a)f(x)=0=f(xa)$，故核为双边理想。像含 $f(1_R)=1_S$，对差和积封闭，因为 $f(x)f(y)=f(xy)$，故为含幺子环。最后 $f(x)=f(y)\iff x-y\in\ker f$，从而单射等价于核为零。

> 环同态的核是双边理想，像是含单位元的子环，核为零恰好等价于单射。
