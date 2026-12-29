# 利用内射或投射消解计算导出范畴中的态射
`imp.ext-is-rhom` · 推出 · strong 边 · 根 `../`

`def.ext` 扩展群 Ext + `def.right-derived-functor` 左/右导出函子 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.ext-is-rhom` Ext 就是导出 Hom

取有足够多内射对象的阿贝尔范畴，由 `thm.k-plus-injectives`，令 $K^\bullet\to I^\bullet$ 为下有界内射消解。将 $M$ 置于零次。由导出范畴中拟同构可逆及下有界内射复形的比较定理，
$$\operatorname{Ext}^n(M,K^\bullet)=\operatorname{Hom}_D(M,I^\bullet[n])\cong\operatorname{Hom}_{\mathbf K}(M,I^\bullet[n]).$$
由 `prop.derived-category-additive`，局部化函子保持态射加法，所以这是群同构。链映射由 $u:M\to I^n$ 确定，条件是 $d^nu=0$。两映射同伦正是其差为 $d^{n-1}v$，其中 $v:M\to I^{n-1}$，平移产生的符号可吸收到 $v$ 中。故右端是 

> 续见 proofs/imp.ext-is-rhom.2.md
