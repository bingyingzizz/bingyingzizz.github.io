# 自由预层的投射消解与加细相容性
`imp.cech-fixed-sieve-comparison` · 推出 · strong 边 · 根 `../`

`def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.cech-complex` Čech 复形 + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `prop.ext-is-rhom` Ext 就是导出 Hom + `prop.cech-refinement-map` 加细映射诱导的 Čech 映射 + `ax.choice` 选择公理 → `prop.cech-fixed-sieve-comparison` 固定筛的上同调与 Čech 复形

一步使用`prop.ext-is-rhom`。将上述投射消解去掉增广项、放在非正次数，记为 $P$。由`prop.hom-k-eq-hom-d`的投射版本，
$\operatorname{Ext}^{n}(\mathbb ZR,M)\cong\operatorname{Hom}_{\mathbf K}(P,M[n]).$
右边的上链映射就是 $P^{-n}\to M$ 中消去上一微分像的映射。同伦之差正是经 $P^{-n}\to P^{1-n}$ 分解的映射，故右边恰为`def.cech-complex`的第 $n$ 次上同调。两族态射若生成同一筛，两条上有界投射消解在导出范畴中

> 续见 proofs/imp.cech-fixed-sieve-comparison.5.md
