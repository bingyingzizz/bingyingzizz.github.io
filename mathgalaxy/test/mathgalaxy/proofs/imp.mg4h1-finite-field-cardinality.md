# 有限域的元素个数
`imp.mg4h1-finite-field-cardinality` · 推出 · strong 边 · 根 `../`

`prop.prime-subfield` 域的特征与素域分类 + `prop.coordinate-isomorphism` 坐标同构 → `thm.finite-field-cardinality` 有限域的元素个数

若有限域 $F$ 特征为零，由素域分类它含有 $\mathbb Q$ 的同构像，矛盾。因此它的特征为素数 $p$，素域为 $\mathbb F_p$。

对有限域之间的扩张 $E/F$，全体元素就是一个有限生成集。逐个删去能由其余元素线性表出的向量，直到不能删为止，就得到一组基。记基长为 $d$。由坐标同构，$E$ 与 $F^d$ 一一对应，每个坐标独立有 $|F|$ 种选择，故 $|E|=|F|^d$。应用到 $F/\mathbb F_p$ 即得素数幂公式。

> 有限域 $F$ 的特征为素数 $p$，且 $|F|=p^{[F:\mathbb F_p]}$；有限域扩张 $E/F$ 满足 $|E|=|F|^{[E:F]}$。所以有限域的元素个数必为素数幂。
