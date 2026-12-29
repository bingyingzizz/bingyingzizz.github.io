# 把逐截面上同调层化为高阶直接像
`imp.topos-morphism-derived` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.sheaf-cohomology` 层上同调 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.right-derived-construction` 右导出函子的良定义性 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `thm.giraud` Giraud 定理 + `prop.associated-sheaf-sections` 关联层表示截面 + `def.topos-morphism` 拓扑斯的态射 → `prop.topos-morphism-derived` 拓扑斯态射的导出函子

取阿贝尔层内射消解 $M\to I^\bullet$（Grothendieck 范畴有足够多内射）。由 `thm.giraud` 取目标拓扑斯的小景表示，在其中，把景对象记作其代表预层的层化 $X'$。由 `prop.associated-sheaf-sections` 和逆像与直像的伴随（逆像是左伴随），$(f_*I^j)(X')=I^j(f^{-1}X')$，且自然地与微分相容。故逐截面上同调预层取值为 

> 续见 proofs/imp.topos-morphism-derived.2.md
