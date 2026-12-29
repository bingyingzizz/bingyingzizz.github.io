# 用 Schur 引理计算不可约表示间的 Hom
`imp.character-orthogonality` · 推出 · strong 边 · 根 `../`

`prop.character-inner-product-hom` 特征标配对与 Hom 维数 + `thm.schur-lemma` Schur 引理 + `cor.schur-scalar` 代数闭域上的 Schur 推论 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 → `thm.character-orthogonality` 不可约特征标的正交性

若两个不可约表示不同构，Schur 引理排除一切非零同态，故维数为零。若二者同构，固定一个同构 $u:V_1\to V_2$。映射 $T\mapsto u^{-1}T$ 将上述空间同构到 $\operatorname{End}_G(V_1)$，逆映射为 $S\mapsto uS$。由 Schur 引理的纯量推论，这个自同态空间恰为 $F\operatorname{id}_{V_1}$，故维数为一。

> 设 $G$ 为有限群，$F$ 为域，$|G|\cdot1_F\ne0$，$F$ 代数闭，$V_1,V_2$ 是有限维不可约表示。则 $\langle\chi_{V_1},\chi_{V_2}\rangle=1$（若 $V_1\cong V_2$），否则为 $0$。
