# 逐项取核与余核验证
`imp.complexes-abelian` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `prop.abelian-category-criteria` 阿贝尔范畴的判据 + `prop.complex-additive` 复形范畴是加法范畴 + `prop.complex-limits` 复形的逐项极限与余极限 → `prop.complexes-abelian` 复形范畴是阿贝尔范畴

按 `prop.abelian-category-criteria`，在预阿贝尔范畴中，只需验证每个态射的典范比较态射 $\operatorname{coim} f \to \operatorname{im} f$ 是同构。

由 `prop.complex-additive` 的加法性和 `prop.complex-limits` 逐项计算核、余核的性质，复形范畴是预阿贝尔的。核的微分由源复形的微分限制得到，余核的微分由靶复形的微分诱导；分别与核的单态射复合或预合成余核的满态射，就由 `def.cochain-complex` 中原微分的平方为零得到 $d^{2} = 0$。像和余像分别再取核和余核，故比较态射 $\operatorname{coim} \to \operatorname{im}$ 也逐项计算。

> 续见 proofs/imp.complexes-abelian.2.md
