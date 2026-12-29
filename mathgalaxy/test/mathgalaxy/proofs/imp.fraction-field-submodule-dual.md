# 由一个非零元确定乘数
`imp.fraction-field-submodule-dual` · 推出 · strong 边 · 根 `../`

`def.int-domain` 整环 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `def.submodule` 子模 + `def.module-hom` 模同态 + `prop.hom-bimodule-target-action` 目标双模在 Hom 上的作用 → `prop.fraction-field-submodule-dual` 分式域子模的对偶

左边对加法、负号和乘 $R$ 闭合。乘法映射良定义且 $R$-线性。固定 $0\ne x\in M$；若 $f_c=0$，则 $cx=0$，故 $c=0$。给定 $f:M\to R$，置 $c=f(x)/x$。对任意 $y\in M$，写 $y/x=a/b$，$a,b\in R,b\ne0$（$y=0$ 亦可）。于是 $by=ax$，二者均在 $M$ 内，故 $bf(y)=af(x)$。在 $K$ 中除以 $b$ 得 $f(y)=cy$，因此 $cM\subseteq R$ 且 $f=f_c$。对包含 $M\subseteq N$，$\{c:cN\subseteq R\}\subseteq\{c:cM\subseteq R\}$，对应于 Hom 限制，公式交换。
