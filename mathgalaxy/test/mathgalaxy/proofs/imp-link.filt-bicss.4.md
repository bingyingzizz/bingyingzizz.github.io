# 分别按列与按行过滤总复形
`imp-link.filt-bicss` · 推出 · strong 边 · 根 `../`

`def.bicomplex` 双复形 + `thm.filtered-complex-spectral` 过滤复形给出谱序列 + `prop.filtered-complex-exact-couple` 过滤复形给出正合偶 + `prop.filtered-complex-spectral-natural` 过滤复形谱序列的自然性 + `def.total-complex` 总复形 → `prop.bicomplex-spectral` 双复形给出谱序列

**自然性。** 双复形的态射逐项与 $d,d'$ 交换，故在总复形上给出保持列过滤的链映射，转置后又保持行过滤，并与 $\theta$ 交换。两次应用 `prop.filtered-complex-spectral-natural` 即可。
