# 取一个特征值，再用 Schur 引理
`imp.schur-scalar` · 推出 · strong 边 · 根 `../`

`thm.schur-lemma` Schur 引理 + `prop.char-poly-basic` 特征多项式的系数与根 + `def.algebraically-closed` 代数闭域 → `cor.schur-scalar` 代数闭域上的 Schur 推论

取 $T\in\operatorname{End}_A(V)$。不可约性要求 $V\ne0$，故特征多项式的次数 $\dim_F V$ 为正。由代数闭性可取根 $\lambda\in F$。根据特征多项式的根与特征值的对应，有 $v\ne0$ 满足 $Tv=\lambda v$。

于是 $T-\lambda\operatorname{id}_V$ 的核非零。它仍与每个作用算子交换，故是表示自同态。若它非零，由 Schur 引理它就是同构，这与核非零矛盾。所以 $T=\lambda\operatorname{id}_V$。反过来，每个标量算子都与代数作用交换。

> 结论：$F$ 代数闭且 $V$ 是有限维不可约表示时，$\operatorname{End}_A(V)=F\operatorname{id}_V$。
