# 在单位元处取值构造互逆映射，再用限制的正合性
`imp.coinduction-adjunction` · 推出 · strong 边 · 根 `../`

`def.coinduced-module` 余诱导模 + `def.scalar-restriction` 标量限制 + `def.adjoint` 伴随函子 + `prop.scalar-restriction-exact` 标量限制的正合性 + `prop.right-adjoint-injective` 右伴随保持内射对象 → `prop.coinduction-adjunction` 标量限制与余诱导的伴随

**两个映射落在所说的群中。** 给定 $R$-线性的 $u:f_{\ast}N\to M$，令 $g_u(n)(t)=u(tn)$。则 $g_u(n)(f(r)t)=u(f(r)tn)=r\,g_u(n)(t)$，故 $g_u(n)\in\operatorname{Hom}_R(S,M)$。又有 $g_u(sn)(t)=u(tsn)=g_u(n)(ts)=(s\cdot g_u(n))(t)$，故 $g_u$ 是 $S$-线性的。

反过来，给定 $S$-线性的 $g$，令 $u_g(n)=g(n)(1)$。标量限制以 $f(r)n$ 为 $r$ 的作用，因此
$$u_g(f(r)n)=(f(r)\cdot g(n))(1)=g(n)(f(r))=r\,g(n)(1)=r\,u_g(n).$$

> 续见 proofs/imp.coinduction-adjunction.2.md
