# 自由预层的投射消解与加细相容性
`imp.cech-fixed-sieve-comparison` · 推出 · strong 边 · 根 `../`

`def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.cech-complex` Čech 复形 + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `prop.ext-is-rhom` Ext 就是导出 Hom + `prop.cech-refinement-map` 加细映射诱导的 Čech 映射 + `ax.choice` 选择公理 → `prop.cech-fixed-sieve-comparison` 固定筛的上同调与 Čech 复形

**加细。** 设 $\mathfrak X'$ 加细 $\mathfrak X$，生成的筛依次为 $R'\subseteq R$。一个加细映射在上述两条投射消解间给出逐项链映射，增广后是 $\mathbb ZR'\to\mathbb ZR$。故向 $M$ 取 Hom 后，它在上同调上诱导的同态就是限制 $H^n(R,M)\to H^n(R',M)$。由 `prop.cech-refinement-map`，这个同态与加细映射的选取无关。

> 续见 proofs/imp.cech-fixed-sieve-comparison.7.md
