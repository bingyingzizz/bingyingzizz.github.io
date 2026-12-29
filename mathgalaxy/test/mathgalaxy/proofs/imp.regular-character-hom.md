# 在单位元处求值，计算不可约表示的实际重数
`imp.regular-character-hom` · 推出 · strong 边 · 根 `../`

`thm.maschke` Maschke 定理 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 + `thm.schur-lemma` Schur 引理 + `cor.schur-scalar` 代数闭域上的 Schur 推论 + `prop.direct-sum-representation-universal` 直和表示的泛性质 + `prop.character-operations` 特征标的运算 + `ex.regular-representation` 正则表示 → `cor.regular-character-decomposition` 正则特征标的分解

由 Maschke 定理，$F[G]$ 是有限个不可约表示的直和。任取一个不可约表示 $U$，暂不假设它出现在分解中。由群表示与群代数表示的对应，$U$ 是单 $F[G]$-模。取 $u\ne0$，则 $F[G]u$ 是非零子模，故等于 $U$。因此 $U$ 由有限集 $\{gu:g\in G\}$ 张成，可以应用有限维的纯量结论。设它出现 $m$ 次，允许 $m=0$。

> 续见 proofs/imp.regular-character-hom.2.md
