# 过滤复形的长正合列组成正合偶
`imp.filtered-exact-couple` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `thm.exact-couple-spectral` 正合偶给出谱序列 + `thm.long-exact` 长正合列 + `prop.induced-cohomology-filtration` 上同调的诱导过滤 → `prop.filtered-complex-exact-couple` 过滤复形给出正合偶

$j(\ker i^{r-1})$ 由 $F^p$ 中在 $F^{p-r+1}$ 里成为边界的闭链给出，即 $B_r^{p,q}$ 的像。又 $dF^pK^{n-1}\subseteq B_r$（$r\ge1$），故
$$E_r^{p,q}=\frac{Z_r+F^{p+1}K^n}{B_r+F^{p+1}K^n}\cong\frac{Z_r}{B_r+(Z_r\cap F^{p+1}K^n)}=\frac{Z_r}{B_r+Z_{r-1}^{p+1,q-1}} .$$
微分：$x\in Z_r$ 时 $ke=[dx]$，$dx\in F^{p+r}K$，故 $d_r[x]=[dx]$。

> 续见 proofs/imp.filtered-exact-couple.4.md
