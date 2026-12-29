# 复商的坐标取整
`imp.gaussian-integers-euclidean` · 推出 · strong 边 · 根 `../`

`def.gaussian-integer-norm` Gauss 整数及其范数 + `def.euclidean-domain` Euclid 整环 + `prop.complex-field` 复数域与模的乘法性 → `prop.gaussian-integers-euclidean` Gauss 整数环是 Euclid 整环

取 $z=a+bi,w=c+di$，则 $z-w=(a-c)+(b-d)i$，$zw=(ac-bd)+(ad+bc)i$，系数仍为整数。因此 $\mathbb Z[i]$ 是复数域的含幺子环，故为整环。由复共轭的乘法性，$N(zw)=N(z)N(w)$，且非零元的范数是正整数。

给定 $a,b\in\mathbb Z[i]$ 且 $b\ne0$，在复数域中写 $a/b=u+iv$。令 $m=\lfloor u+1/2\rfloor$、$n=\lfloor v+1/2\rfloor$，则 $|u-m|,|v-n|\le1/2$。取 $q=m+in$、$r=a-bq$。则 $q,r\in\mathbb Z[i]$ 且 $a=bq+r$。

若 $r=0$，已完成。否则，由高斯整数的 $N(z)=z\bar z=|z|^2$ 与模的乘性 $|zw|=|z|\,|w|$，
$$N(r)=|b|^2\,|a/b-q|^2\le\tfrac12N(b)<N(b).$$
故满足欧几里得条件。
