# 改写凸性不等式并比较加权平均
`imp.convex-secant-slopes` · 推出 · strong 边 · 根 `../`

`def.convex-function` 凸函数 → `prop.convex-secant-slopes` 凸函数的割线斜率判据

**第一条与第二条。** 设 $x<w<z$，令 $t=(w-x)/(z-x)$，则 $0<t<1$ 且 $w=(1-t)x+tz$。凸性不等式 $f(w)\le(1-t)f(x)+tf(z)$ 两边乘以 $z-x$，得

$$(z-x)f(w)\le(z-w)f(x)+(w-x)f(z).$$

因 $z-x=(z-w)+(w-x)$，移项后等价于 $(z-w)(f(w)-f(x))\le(w-x)(f(z)-f(w))$，再除以正数 $(z-w)(w-x)$，等价于 $R(x,w)\le R(w,z)$。

各步均可逆。当 $x<z$ 且 $0<t<1$ 时，凸性条件恰对应全部这样的三点。若 $x>z$，交换两点并把 $t$ 换成 $1-t$。若两点相同或 $t$ 为 $0,1$，不等式自动取等。故前两条等价。

**第二条与第三条。** 由

$$R(x,z)=\frac{w-x}{z-x}R(x,w)+\frac{z-w}{z-x}R(w,z),$$

$R(x,z)$ 是另两个斜率的加权平均，两个权重为正且和为一。因此第二条推出第三条，反向显然。

> 续见 proofs/imp.convex-secant-slopes.2.md
