# 取 Euclid 函数值最小的非零元
`imp.ring-euclid-pid` · 推出 · strong 边 · 根 `../`

`def.euclidean-domain` Euclid 整环 + `prop.nat-well-order` 自然数的良序性 + `def.ideal` 理想 + `def.pid` 主理想整环 → `prop.euclidean-pid` Euclid 整环是主理想整环

设 $I$ 是 Euclid 整环 $A$ 的理想。若 $I=(0)$，它已由零生成。否则，由自然数的良序性，可取 $b\in I\setminus\{0\}$ 使 $N(b)$ 最小。

任取 $a\in I$，作带余除法 $a=qb+r$。因为 $b\in I$，有 $qb\in I$，故 $r=a-qb\in I$。若 $r\ne0$，则 $N(r)<N(b)$，与 $b$ 的选取矛盾。于是 $a=qb\in(b)$，即 $I\subseteq(b)$。另一方面 $I$ 含 $b$ 的所有倍元，所以 $(b)\subseteq I$。这就证明每个理想都是主理想。

> Euclid 整环中，在非零理想里取 Euclid 函数值最小的非零元即可生成该理想。
