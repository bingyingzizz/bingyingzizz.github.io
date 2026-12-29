# 正合偶 $\implies$ 谱序列；两侧有界时收敛
`imp.exact-couple-spectral` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `def.spectral-sequence` 谱序列 + `prop.derived-couple-exact` 导出偶的正合性 → `thm.exact-couple-spectral` 正合偶给出谱序列

**$d_r$ 良定义。** 设 $e\in Z_r^{p,q}$，$ke=i^{r-1}x$，$x\in D^{p+r,q-r+1}$。$x$ 可改动 $\ker i^{r-1}$ 中元素，$jx$ 改动 $B_r$ 中元素。$kjx=0$ 故 $jx\in Z_r$。若 $e\in B_r\subseteq\ker k$，则 $i^{r-1}x=0$，$jx\in B_r$。故 $d_r[e]=[jx]$ 良定义，双次数 $(r,1-r)$；且 $k(jx)=0=i^{r-1}0$ 给出 $d_r^2=0$。

**核。** $d_r[e]=0$ 即 $jx\in B_r$，即 $x\in\ker i^{r-1}+\ker j=\ker i^{r-1}+iD$。这等价于 $ke=i^{r-1}x\in i^{r}D$：若 $x=y+iz$ 且 $i^{r-1}y=0$，则 $ke=i^rz$；反之 $ke=i^rz$ 时 $i^{r-1}(x-iz)=0$。故 $\ker d_r=Z_{r+1}/B_r$。

> 续见 proofs/imp.exact-couple-spectral.3.md
