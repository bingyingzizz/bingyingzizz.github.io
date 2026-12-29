# 在列过滤的第一页比较增广
`imp.total-complex-injective-resolution` · 推出 · strong 边 · 根 `../`

`prop.bicomplex-spectral` 双复形给出谱序列 + `def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `prop.filtered-complex-spectral-natural` 过滤复形谱序列的自然性 + `def.bicomplex` 双复形 → `prop.total-complex-injective-resolution` 全复形还是内射消解

按`prop.bicomplex-spectral`取列过滤，先算纵向上同调。每列是消解，所以第零行的上同调由 $K^p$ 同构地给出，其余行的上同调全为零。因而增广在第一页诱导同构。它的总复形映射保持列过滤，两侧的列过滤都逐次有限，故由`prop.filtered-complex-spectral-natural`，$K^\bullet\to\operatorname{Tot}I$ 是拟同构。全复形确为内射消解。
