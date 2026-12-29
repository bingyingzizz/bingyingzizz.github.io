# 过滤复形的长正合列组成正合偶
`imp.filtered-exact-couple` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `thm.exact-couple-spectral` 正合偶给出谱序列 + `thm.long-exact` 长正合列 + `prop.induced-cohomology-filtration` 上同调的诱导过滤 → `prop.filtered-complex-exact-couple` 过滤复形给出正合偶

**构造偶。** 短正合列 $0 \to F^{p+1}K \to F^{p}K \to \operatorname{Gr}^{p}K \to 0$ 的长正合列（`thm.long-exact`，蛇引理给出连接同态）
$$\cdots \to H^{n}(F^{p+1}K) \xrightarrow{\ i\ } H^{n}(F^{p}K) \xrightarrow{\ j\ } H^{n}(\operatorname{Gr}^{p}K) \xrightarrow{\ k\ } H^{n+1}(F^{p+1}K) \to \cdots$$
在 $D_1^{p,q}=H^{p+q}(F^pK)$、$E_1^{p,q}=H^{p+q}(\operatorname{Gr}^pK)$ 下给出双次数 $(-1,1)$、$(0,0)$、$(1,0)$ 的 $i,j,k$；三处正合就是长正合列的正合性。由 `thm.exact-couple-spectral` 得谱序列。

> 续见 proofs/imp.filtered-exact-couple.2.md
