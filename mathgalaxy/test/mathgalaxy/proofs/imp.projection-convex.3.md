# 平行四边形法则与变分不等式 $\implies$ 凸闭集投影
`imp.projection-convex` · 推出 · strong 边 · 根 `../`

`def.hilbert-space` Hilbert 空间 + `ax.choice` 选择公理 + `def.convex-set` 凸集 + `def.closed-set` 闭集与闭包 + `def.inner-product` 内积 + `def.norm` 范数 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.parallelogram-inner-product` 平行四边形法则 + `def.sup-inf` 确界 → `thm.projection-convex` 凸闭集的最近点

**(2) 变分刻画。** 设 $y=P_C(x)$，则 $y\in C$。对 $z\in C$、$t\in(0,1]$，$y+t(z-y)\in C$，故
$$d^2\le\|x-y-t(z-y)\|^2=d^2-2t\operatorname{Re}\langle x-y,z-y\rangle+t^2\|z-y\|^2 .$$
除以 $t>0$ 得 $2\operatorname{Re}\langle x-y,z-y\rangle\le t\|z-y\|^2$，令 $t\to0^+$。反之设 $y\in C$ 满足不等式，则对 $z\in C$
$$\|x-z\|^2=\|x-y\|^2-2\operatorname{Re}\langle x-y,z-y\rangle+\|z-y\|^2\ge\|x-y\|^2,$$
故 $y$ 是最近点，由唯一性 $y=P_C(x)$。

> 续见 proofs/imp.projection-convex.4.md
