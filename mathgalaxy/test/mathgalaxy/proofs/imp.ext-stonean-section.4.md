# 在内射消解上逐项使用张量与内 Hom 的伴随
`imp.ext-stonean-section` · 推出 · strong 边 · 根 `../`

`lem.stonean-projective` Stonean 给出有限表现投射对象 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `prop.ext-is-rhom` Ext 就是导出 Hom + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* + `prop.grothendieck-enough-injectives` Grothendieck 范畴有足够多内射 + `prop.right-derived-construction` 右导出函子的良定义性 → `lem.ext-stonean-section` Stonean 上 Ext 的截面公式

 自然，所以同微分交换。截面函子保持核与余核，也就保持上同调。按右导出函子的构造，左端的第 $n$ 次上同调是 $\underline{\operatorname{Ext}}^n_{\mathbb Z}(M,N)(S)$。右端由普通 Ext 的内射消解公式给出 $\operatorname{Ext}^n_{\mathbb Z}(M\cdot S,N)$。逐项对应对 $M,S$ 自然，对 $N$ 的自然性来自内射消解之间的比较映射。取 $S=*$ 时，$\mathbb Z[*]$ 是张量单位，

> 续见 proofs/imp.ext-stonean-section.5.md
