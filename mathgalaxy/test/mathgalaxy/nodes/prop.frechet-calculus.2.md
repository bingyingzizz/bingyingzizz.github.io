# Fréchet 导数的基本性质　`prop.frechet-calculus`　·　续页（第 2 页）
[在星图里打开](../#n=prop.frechet-calculus)　·　第 1 页 [nodes/prop.frechet-calculus.md](./prop.frechet-calculus.md)

## 陈述（续）
沿用 Fréchet 导数的记号。
1. 若 $f$ 在 $a$ 可微，则它在该点连续且 Gâteaux 可微，每个方向 $v$ 的实参数方向导数都等于 $Df(a)v$，因而导数唯一。
2. 设 $g$ 在包含 $f(a)$ 的开集上定义并取值于同一标量域上的赋范空间。若 $f$ 在 $a$ 可微，$g$ 在 $f(a)$ 可微，则 $D(g\circ f)(a)=Dg(f(a))\circ Df(a)$。
3. 若 $a\ne b$，$[a,b]\subseteq\Omega$，$f$ 在线段上连续并在开线段各点可微，则存在 $0<c<1$ 使
$$\|f(b)-f(a)\|\le\|b-a\|\,\|Df(a+c(b-a))\|.$$
若开线段上的导数在算子范数下有界，取上确界得到
$$\|f(b)-f(a)\|\le\|b-a\|\sup_{0<t<1}\|Df(a+t(b-a))\|.$$

> 续见 [nodes/prop.frechet-calculus.3.md](./prop.frechet-calculus.3.md)
