# 在内射消解上逐项使用张量与内 Hom 的伴随
`imp.ext-stonean-section` · 推出 · strong 边 · 根 `../`

`lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.ext-is-rhom` Ext 就是导出 Hom + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.right-derived-construction` 右导出函子的良定义性 → `lem.ext-stonean-section` Stonean 上 Ext 的截面公式

$$\begin{aligned}
\underline{\operatorname{Hom}}_{\mathbb Z}(M,I^q)(S)
&\cong\operatorname{Hom}_{\mathbb Z}(\mathbb{Z}[S],\underline{\operatorname{Hom}}_{\mathbb Z}(M,I^q))\\
&\cong\operatorname{Hom}_{\mathbb Z}(\mathbb{Z}[S]\otimes_{\mathbb Z}M,I^q)\\
&\cong\operatorname{Hom}_{\mathbb Z}(M\cdot S,I^q).
\end{aligned}$$
这些同构对 $I^q$

> 续见 proofs/imp.ext-stonean-section.4.md
