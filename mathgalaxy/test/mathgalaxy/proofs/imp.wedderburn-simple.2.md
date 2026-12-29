# 取极小左理想并用 Schur 引理
`imp.wedderburn-simple` · 推出 · strong 边 · 根 `../`

`def.simple-algebra` 单代数 + `prop.annihilator-two-sided` 零化子是双边理想 + `thm.schur-lemma` Schur 引理 + `thm.burnside-surjectivity` 半单表示的双中心化子定理 + `def.division-algebra` 除法代数 + `def.free-module` 自由模 + `prop.end-regular-left` 左正则模的自同态环 + `prop.endomorphisms-finite-power-matrix` 有限直和的自同态环是矩阵环 + `cor.schur-scalar` 代数闭域上的 Schur 推论 → `thm.wedderburn-simple` 单代数的 Wedderburn 结构定理

数。定义 $\Phi:A\to\operatorname{End}_D(V)$，$a\mapsto(v\mapsto av)$。由零化子是双边理想，$\ker\Phi=\operatorname{Ann}_A(V)$ 是 $A$ 的双边理想。因 $V\ne0$，单位元不在其中，故它是真理想。由 $A$ 的单性，

> 续见 proofs/imp.wedderburn-simple.3.md
