# 在单位元处取值构造互逆映射，再用限制的正合性
`imp.coinduction-adjunction` · 推出 · strong 边 · 根 `../`

`def.coinduced-module` 余诱导模 + `def.scalar-restriction` 标量限制 + `def.adjoint` 伴随函子 + `prop.scalar-restriction-exact` 标量限制的正合性 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `prop.coinduction-adjunction` 标量限制与余诱导的伴随

**互逆与自然性。** 一方面 $g_u(n)(1)=u(n)$。另一方面 $u_g(tn)=(t\cdot g(n))(1)=g(n)(t)$。所以两个构造互逆，它们显然保持加法。对 $S$-线性的 $a:N'\to N$ 与 $R$-线性的 $b:M\to M'$，由 $a(tn')=t\,a(n')$ 可知 $b\circ u\circ a$ 对应 $n'\mapsto b\circ g_u(a(n'))$。同构因而自然，这就是 `def.adjoint` 中的伴随。

**保持内射模。** 由 `prop.scalar-restriction-exact`，左伴随 $f_{\ast}$ 正合，故保持单态射。由 `prop.right-adjoint-injective`，右伴随把内射 $R$-模送到内射 $S$-模。∎
