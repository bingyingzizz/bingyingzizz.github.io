# 用生成元上的导出比较构造完备化与张量积
`imp.analytic-modules` · 推出 · strong 边 · 根 `../`

`def.analytic-ring` 解析环 + `def.analytic-complete-module` 解析环上的完备模 + `lem.completion-complex-criterion` 从复形比较推出核的比较 + `lem.solid-completion-criterion` 完备化判据 + `prop.condab-generated` CondAb 由有限表现投射对象生成 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condab-section` 截面函子保极限余极限 → `thm.analytic-modules` 解析环上的完备模与完备复形

当 $A$ 交换时，取 $L_{\mathcal A}(M\otimes_A N)$。要替换一个因子为其反射，因两边保余极限，可在 $A[S],A[T]$ 上检验。对完备模 $B$ 测试，需比较
$$\operatorname{Hom}_A(\mathcal A[S]\otimes_A A[T],B)\longrightarrow\operatorname{Hom}_A(A[S]\otimes_A A[T],B).$$
由 $A[T]=A\otimes_{\mathbb Z}\mathbb Z[T]$ 及内 Hom 的测试空间公式，这正是内 Hom 比较在 $T$ 上的取值。再交换两个因子，得到对两个因子的比较。由反射的泛性质，结合、

> 续见 proofs/imp.analytic-modules.6.md
