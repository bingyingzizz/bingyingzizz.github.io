# 限制标量保持完备性与伴随的分解
`imp.analytic-base-change` · 推出 · strong 边 · 根 `../`

`thm.analytic-modules` 解析环上的完备模与完备复形 + `def.analytic-ring-map` 解析环映射 + `def.adjoint` 伴随函子 + `lem.solid-completion-criterion` 完备化判据 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.condab-section` 截面函子保极限余极限 + `prop.filtered-exact` 滤过余极限正合 → `prop.analytic-base-change` 解析环的标量延拓

对任意凝聚态 $A$-模 $M$ 和 $\mathcal B$-完备模 $N$，有自然双射
$$\operatorname{Hom}_B(L_{\mathcal B}(M\otimes_A B),N)
\cong\operatorname{Hom}_A(M,UN)
\cong\operatorname{Hom}_A(L_{\mathcal A}M,UN).$$
式中 Hom 为底层凝聚态模范畴的普通 Hom；完备子范畴是全子范畴。由此得到分解和伴随。以 $M=A[S]$ 测试，右端等于 $N(S)$，故左伴随把 $\mathcal A[S]$ 送到 $\mathcal B[S]$。限制标量正合，故与取上同调交换。由完备复形的上同调判据，导出限制同样取值于 $D(\mathcal A)$，导出伴随给出

> 续见 proofs/imp.analytic-base-change.3.md
