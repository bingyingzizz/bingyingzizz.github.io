# 用 Zorn 引理选取与子表示直和的极大分量族
`imp.subquotient` · 推出 · strong 边 · 根 `../`

`def.semisimple-representation` 半单表示 + `prop.quotient-representation-construction` 商表示的良定义与投影 + `lem.zorn` Zorn 引理 + `def.subrepresentation` 子表示 + `def.irreducible-representation` 不可约表示 + `def.direct-sum-representation` 表示的直和 → `prop.semisimple-subquotient` 半单表示的子与商

设 $V=\bigoplus_{i\in I}S_i$，各 $S_i$ 不可约，$W$ 为子表示。在满足 $W\cap\bigoplus_{j\in J}S_j=0$ 的子集 $J\subseteq I$ 中按包含排序。空集可取，链的并仍满足条件，因为每个向量只有有限支撑。由 Zorn 引理取极大 $J$，记 $U=\bigoplus_{j\in J}S_j$。若某个 $S_i$ 不包含于 $W+U$，则 $S_i\cap(W+U)$ 是 $S_i$ 的真子表示，故为零。此时 $i\notin J$。若 $w=u+s$，其中 $w\in W,u\in U,s\in S_i$，则 $s=w-u$ 属于这个零交，故 $s=0$，再由 $W\cap U=0$ 得 $w=0$。于是 $J\cup\{i\}$ 仍满足条件，与极大性矛盾。因此 $V=W\oplus U$，商表示同

> 续见 proofs/imp.subquotient.2.md
