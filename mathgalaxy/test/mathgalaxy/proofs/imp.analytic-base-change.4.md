# 限制标量保持完备性与伴随的分解
`imp.analytic-base-change` · 推出 · strong 边 · 根 `../`

`thm.analytic-modules` 解析环上的完备模与完备复形 + `def.analytic-ring-map` 解析环映射 + `def.adjoint` 伴随函子 + `lem.solid-completion-criterion` 完备化判据 + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.condab-section` 截面函子保极限余极限 + `prop.filtered-exact` 滤过余极限正合 → `prop.analytic-base-change` 解析环的标量延拓

群创建：逐测试对象使用集合中的滤过余极限与有限乘积交换，使相容的 $A$-作用下降到余极限，作用公理与限制映射相容；核、余核也分别在底层凝聚态阿贝尔群形成并带诱导作用。在这族生成测试对象上检验核、余核及正合性，忘却保持且反映正合。故底层凝聚态 $A$-模范畴继承 AB5。根据 `thm.analytic-modules`，完备子范畴对底层核、余核、直和和小余极限封闭，因而滤过余极限在底层计算且仍然正合。按 `lem.solid-completion-criterion` 证明中的

> 续见 proofs/imp.analytic-base-change.5.md
