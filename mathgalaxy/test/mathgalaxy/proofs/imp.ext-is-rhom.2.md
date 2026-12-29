# 利用内射或投射消解计算导出范畴中的态射
`imp.ext-is-rhom` · 推出 · strong 边 · 根 `../`

`def.ext` 扩展群 Ext + `def.right-derived-functor` 左/右导出函子 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `thm.k-plus-injectives` 下有界内射复形与导出范畴 + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.ext-is-rhom` Ext 就是导出 Hom

$H^n\operatorname{Hom}(M,I^\bullet)$，即所求右导出函子。对偶情形取上有界投射消解 $P^\bullet\to L^\bullet$，由源端比较得 $\operatorname{Hom}_D(L^\bullet,N[n])\cong\operatorname{Hom}_{\mathbf K}(P^\bullet,N[n])$。链映射是满足 $u d^{-n-1}=0$ 的 $u:P^{-n}\to N$，同伦的差为 $v d^{-n}$，故商即 $H^n\operatorname{Hom}(P^\bullet,N)$。
