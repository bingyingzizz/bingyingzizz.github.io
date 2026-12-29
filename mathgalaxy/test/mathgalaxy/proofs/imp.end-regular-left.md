# 在单位元处求值，按复合次序计算右乘
`imp.end-regular-left` · 推出 · strong 边 · 根 `../`

`def.module-hom` 模同态 + `def.opposite-ring` 反环 + `def.ring` 环 + `def.ring-hom` 环同态 → `prop.end-regular-left` 左正则模的自同态环

对每个 $a\in R$，分配律给出 $r_a(x+y)=r_a(x)+r_a(y)$，结合律给出 $r_a(bx)=(bx)a=b(xa)=br_a(x)$。因此 $r_a$ 确是左模同态。

反过来，任一左模自同态 $f$ 都满足 $f(x)=f(x\cdot 1)=xf(1)$，所以 $f=r_{f(1)}$。又 $r_a(1)=a$，故右乘与在单位元处求值互为逆映射。

逐点计算得 $r_{a+b}=r_a+r_b$，且 $r_1=\mathrm{id}_R$。最后，先右乘 $b$ 再右乘 $a$ 给出
$$(r_a\circ r_b)(x)=(xb)a=x(ba)=r_{ba}(x).$$
在反环中 $a\cdot_{\mathrm{op}} b=ba$，故该双射也保持乘法。

> 对含幺环 $R$，右乘给出典范环同构 $R^{\mathrm{op}}\cong\operatorname{End}_R({}_R R)$，$a\mapsto(x\mapsto xa)$。逆映射是 $f\mapsto f(1)$。
