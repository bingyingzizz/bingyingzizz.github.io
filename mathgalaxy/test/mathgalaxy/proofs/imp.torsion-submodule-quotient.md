# 将消去各元素的非零标量相乘
`imp.torsion-submodule-quotient` · 推出 · strong 边 · 根 `../`

`def.torsion-submodule` 挠子模 + `def.torsion-free-module` 无挠模 + `def.int-domain` 整环 + `def.submodule` 子模 + `def.module-hom` 模同态 + `prop.quotient-module-universal` 商模的泛性质 → `prop.torsion-submodule-quotient` 模去挠子模

记 $T=M_{\mathrm{tors}}$。

**子模。** $1\cdot0=0$，故 $0\in T$。设 $m,n\in T$，取非零的 $r,s\in R$ 使 $rm=0$、$sn=0$。$R$ 是整环，故 $rs\ne0$，且
$$rs(m+n)=s(rm)+r(sn)=0.$$
于是 $m+n\in T$。对任意 $a\in R$，有 $r(am)=a(rm)=0$，故 $am\in T$。取 $a=-1$ 即知 $T$ 对取负封闭，所以 $T$ 是子模。

> 续见 proofs/imp.torsion-submodule-quotient.2.md
