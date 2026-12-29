# Euler 函数的因数和
`imp.euler-phi-divisor-sum` · 推出 · strong 边 · 根 `../`

`def.euler-phi` Euler 函数 + `def.gcd` 最大公因数 + `thm.bezout` Bézout 恒等式 + `prop.integer-divisibility-laws` 整除的基本性质 → `prop.euler-phi-divisor-sum` Euler 函数的因数和

将 $1\le k\le n$ 按 $g=\gcd(k,n)$ 分组。固定正因数 $g\mid n$，置 $d=n/g$。若 $k$ 在该组，则写 $k=gj$（$1\le j\le d$）。由 Bézout 恒等式，$gj,gd$ 的某个整系数组合为 $g$，除以 $g>0$ 得 $j,d$ 的整系数组合为 $1$，故 $\gcd(j,d)=1$。

反之，若 $1\le j\le d$ 且 $\gcd(j,d)=1$，由 Bézout 恒等式取 $uj+vd=1$，两边乘 $g$ 得 $u(gj)+v(gd)=g$。因此 $g$ 是 $gj,gd$ 的公因数，而任何正公因数都整除它们的这个整系数组合 $g$，故最大公因数恰为 $g$。于是该组与 $1\le j\le d$ 且 $\gcd(j,d)=1$ 的整数一一对应，共 $\varphi(d)$ 个。

改变 $g$ 时 $d$ 恰好遍历全部正因数。各组不交且覆盖所有 $k$，由此得式。
