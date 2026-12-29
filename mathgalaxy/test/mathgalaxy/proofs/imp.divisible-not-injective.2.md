# 在两个生成元上指定不相容的像，再在原点取值
`imp.divisible-not-injective` · 推出 · strong 边 · 根 `../`

`def.divisible-module` 可除模 + `def.injective-module` 内射模 + `def.field-of-fractions` 分式域 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 → `ex.divisible-not-injective` 可除但不内射的模

**构造 $h$。** 理想 $\mathfrak m$ 的元素写成 $xa+yb$，其中 $a,b\in R$。若 $xa+yb=xa'+yb'$，则 $x(a-a')=y(b'-b)$。令 $x=0$ 可知 $b'-b$ 被 $x$ 整除，因此 $b/x$ 与 $b'/x$ 只差 $R$ 中的元素。于是
$$h(xa+yb)=\frac bx+R$$
良定义且 $R$-线性，并有 $h(x)=0$、$h(y)=1/x+R$。线性映射由它在生成元 $x,y$ 上的值确定，故 $h$ 唯一。

> 续见 proofs/imp.divisible-not-injective.3.md
