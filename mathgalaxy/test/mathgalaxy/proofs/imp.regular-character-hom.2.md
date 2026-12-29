# 在单位元处求值，计算不可约表示的实际重数
`imp.regular-character-hom` · 推出 · strong 边 · 根 `../`

`thm.maschke` Maschke 定理 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 + `thm.schur-lemma` Schur 引理 + `cor.schur-scalar` 代数闭域上的 Schur 推论 + `prop.direct-sum-representation-universal` 直和表示的泛性质 + `prop.character-operations` 特征标的运算 + `ex.regular-representation` 正则表示 → `cor.regular-character-decomposition` 正则特征标的分解

映射 $T\mapsto T(1)$ 给出 $\operatorname{Hom}_{F[G]}(F[G],U)\cong U$，因为任取 $u\in U$，唯一满足 $T(1)=u$ 的模同态就是 $T(a)=au$。另一方面，由直和表示的泛性质，把 $T$ 限制到各个直和项给出到各项同态空间之积的线性同构。这里只有有限项，所以积也是直和。由 Schur 引理，与 $U$ 不同构的项贡献零。由 Schur 引理的纯量推论，与 $U$ 同构的每一项贡献一维。因此 $m=\dim_F U>0$，这同时证明每个不可约表示都出现。

> 续见 proofs/imp.regular-character-hom.3.md
