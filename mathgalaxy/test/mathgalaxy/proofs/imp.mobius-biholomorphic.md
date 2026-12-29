# 在两种坐标下计算导数
`imp.mobius-biholomorphic` · 推出 · strong 边 · 根 `../`

`prop.mobius-group` 分式线性变换成群 + `prop.conformal-iff` 保角性 → `prop.mobius-biholomorphic` 分式线性变换的球面全纯性

设 $T(z)=(az+b)/(cz+d)$，$\Delta=ad-bc\ne0$。源点或像点为无穷远点时，相应地改用坐标 $1/z$。

**有限的非极点。** 此处 $cz+d\ne0$，$T$ 全纯，且 $T'(z)=\Delta/(cz+d)^2\ne0$。

**有限的极点。** 此时 $c\ne0$，极点为 $p=-d/c$，像点为无穷远点，坐标表达式为 $1/T(z)=(cz+d)/(az+b)$。因 $ap+b=-\Delta/c\ne0$，它在 $p$ 附近全纯，导数为 $-\Delta/(ap+b)^2\ne0$。

**无穷远点。** 令 $w=1/z$。若 $c\ne0$，像点 $a/c$ 有限，坐标表达式为 $(a+bw)/(c+dw)$，它在 $w=0$ 附近全纯，在该点的导数为 $-\Delta/c^2\ne0$。若 $c=0$，则 $a,d$ 都非零，像点仍是无穷远点，坐标表达式为 $dw/(a+bw)$，它在 $w=0$ 附近全纯，在该点的导数为 $d/a\ne0$。

> 续见 proofs/imp.mobius-biholomorphic.2.md
