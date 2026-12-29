# 用生成元上的导出比较构造完备化与张量积
`imp.analytic-modules` · 推出 · strong 边 · 根 `../`

`def.analytic-ring` 解析环 + `def.analytic-complete-module` 解析环上的完备模 + `lem.completion-complex-criterion` 从复形比较推出核的比较 + `lem.solid-completion-criterion` 完备化判据 + `prop.condab-generated` CondAb 由有限表现投射对象生成 + `lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.condab-section` 截面函子保极限余极限 → `thm.analytic-modules` 解析环上的完备模与完备复形

上检测态射与正合性。按 `def.analytic-ring`，解析性对直和型复形给出内导出 Hom 比较，在单点上取值就得到普通导出 Hom 比较。对任意 $u:A[S]\to A[T]$，用单项复形 $\mathcal A[T]$ 上的比较取零次上同调，得到唯一的 $F(u):\mathcal A[S]\to\mathcal A[T]$ 满足 $F(u)\iota_S=\iota_T u$。由唯一性，恒等、复合和加法都保持。这就把指定的模族延拓到自由生成元的全子范畴上，并使 $\iota$ 成为自然变换。

> 续见 proofs/imp.analytic-modules.3.md
