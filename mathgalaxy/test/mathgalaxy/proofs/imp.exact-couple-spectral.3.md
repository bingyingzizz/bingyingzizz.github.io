# 正合偶 $\implies$ 谱序列；两侧有界时收敛
`imp.exact-couple-spectral` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `def.spectral-sequence` 谱序列 + `prop.derived-couple-exact` 导出偶的正合性 → `thm.exact-couple-spectral` 正合偶给出谱序列

**像。** $[jx]$ 是像，当且仅当可取 $x$ 使 $i^{r-1}x\in k(E)=\ker i$（这样的 $e$ 自动在 $Z_r$ 中），即 $i^rx=0$。故 $\operatorname{im}d_r=j(\ker i^r)/B_r=B_{r+1}/B_r$。因此 $H(E_r,d_r)\cong Z_{r+1}/B_{r+1}=E_{r+1}$。取 $D_r=i^{r-1}D$、$j_r(i^{r-1}x)=[jx]$、$k_r[e]=ke$，并令 $i_r$ 为原映射的限制。初页就是原偶。若这些公式给出第 $r$ 个偶，下一偶的第一项是再取一次像，第二项是上面算出的上同调。按导出偶定义，对 $i^rx$ 取前像 $i^{r-1}x$ 再取类，得到 $[jx]$，而从新页回到第一项仍取 $ke$，故这些公式逐页成立。

> 续见 proofs/imp.exact-couple-spectral.4.md
