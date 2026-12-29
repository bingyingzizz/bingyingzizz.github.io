# 过滤复形的长正合列组成正合偶
`imp.filtered-exact-couple` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `thm.exact-couple-spectral` 正合偶给出谱序列 + `thm.long-exact` 长正合列 + `prop.induced-cohomology-filtration` 上同调的诱导过滤 → `prop.filtered-complex-exact-couple` 过滤复形给出正合偶

**与直接公式一致。** 元素表示从测试对象出发的态射，取原像时允许先沿满态射拉回。固定 $n=p+q$。$E_1^{p,q}=Z_1^{p,q}/(dF^pK^{n-1}+F^{p+1}K^n)$。设 $x\in Z_1^{p,q}$ 代表 $e$，则 $ke=[dx]\in H^{n+1}(F^{p+1}K)$。$ke\in\operatorname{im}i^{r-1}$ 即 $dx=z+dw$，其中 $z\in F^{p+r}K$、$w\in F^{p+1}K^n$；把 $x$ 换成 $x-w$（代表同一个 $e$）即有 $x\in Z_r^{p,q}$。故 $k^{-1}(\operatorname{im}i^{r-1})$ 是 $Z_r+F^{p+1}K^n$ 的像。

> 续见 proofs/imp.filtered-exact-couple.3.md
