# 对通项的模应用根值判别法
`imp.convergence-radius-2` · 推出 · strong 边 · 根 `../`

`def.power-series` 幂级数 + `prop.complex-field` 复数域与模的乘法性 + `thm.nth-root` n 次方根 + `def.limsup-liminf` 数列的上、下极限 + `thm.root-test` 根值判别法 + `def.absolute-convergence` 绝对收敛 + `def.series` 级数收敛 + `thm.bernoulli` Bernoulli 不等式 → `thm.convergence-radius` 收敛半径

当 $0<R<+\infty$ 且 $t=R$，根值上极限为 $1$。取 $x_0=0$，从 $n=1$ 起分别令 $a_n=1$ 和 $a_n=1/[n(n+1)]$。前者半径为 $1$。对后者，任取 $s>1$，$s^n/[n(n+1)]$ 的相邻项比为 $sn/(n+2)$，最终大于某个固定的 $q>1$。由 `thm.bernoulli`，$q^k\ge1+k(q-1)$，故该数列最终超过 $1$。于是最终有 $1/s<|a_n|^{1/n}\le1$，令 $s\downarrow1$ 得半径亦为 $1$。在 $x=1$ 处，前者发散，后者由 $1/[n(n+1)]=1/n-1/(n+1)$ 裂项相消而收敛。
