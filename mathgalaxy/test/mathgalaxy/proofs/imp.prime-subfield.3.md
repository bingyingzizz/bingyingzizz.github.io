# 由单位元的整数倍确定最小子域
`imp.prime-subfield` · 推出 · strong 边 · 根 `../`

`def.characteristic` 域的特征 + `thm.int-division` 整数的带余除法 + `prop.zmodn-field` 剩余类环的域判据 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `prop.field-domain` 域是整环 + `def.ring-hom` 环同态 → `prop.prime-subfield` 域的特征与素域分类

若特征为 $p>0$，则 $p>1$。若 $p=ab$ 且 $1<a,b<p$，则由最小性，$\iota(a),\iota(b)$ 非零而乘积为零，与域是整环矛盾。故 $p$ 是素数。由整数带余除法，写 $m=qp+r$，$0\le r<p$，则 $\iota(m)=\iota(r)$，由最小性这恰在 $r=0$ 时为零。因此模 $p$ 的剩余类恰与像一一对应，由剩余类环成域判据，这个像是子域，故为素域。

> 对域 $K$，$\iota(n)=n\cdot1_K$ 是从整数环到 $K$ 的唯一保幺环同态。特征为零时核为零，素域同构于 $\mathbb Q$。特征非零时它是素数 $p$，核为 $p\mathbb Z$，素域同构于 $\mathbb F_p$。
