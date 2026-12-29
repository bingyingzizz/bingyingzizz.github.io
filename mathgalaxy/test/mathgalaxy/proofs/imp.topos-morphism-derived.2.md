# 把逐截面上同调层化为高阶直接像
`imp.topos-morphism-derived` · 推出 · strong 边 · 根 `../`

`def.right-derived-functor` 左/右导出函子 + `def.sheaf-cohomology` 层上同调 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `prop.right-derived-construction` 右导出函子的良定义性 + `thm.topos-abelian-grothendieck` 拓扑斯上的阿贝尔群是 Grothendieck 范畴 + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `thm.giraud` Giraud 定理 + `prop.associated-sheaf-sections` 关联层表示截面 + `def.topos-morphism` 拓扑斯的态射 → `prop.topos-morphism-derived` 拓扑斯态射的导出函子

$H^n(f^{-1}X',M)$。由阿贝尔层化的正合性，层化保持核与余核并固定层。把前一微分的靶限制到下一微分的核，再取余核，就得到上同调。因此将此预层层化恰得层复形 $f_*I^\bullet$ 的第 $n$ 个上同调层，按右导出函子的构造即 $R^nf_*M$。
