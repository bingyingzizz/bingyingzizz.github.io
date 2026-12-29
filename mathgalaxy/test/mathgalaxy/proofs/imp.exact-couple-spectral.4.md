# 正合偶 $\implies$ 谱序列；两侧有界时收敛
`imp.exact-couple-spectral` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `def.spectral-sequence` 谱序列 + `prop.derived-couple-exact` 导出偶的正合性 → `thm.exact-couple-spectral` 正合偶给出谱序列

**收敛。** 固定 $(p,q)$，$n=p+q$。当 $r$ 大时 $D^{p+r,q-r+1}=0$（总次数 $n+1$），故 $Z_r=\ker k=jD^{p,q}$。当 $r$ 大时 $D^{p-r+1,q+r-1}=H^n$，故 $\ker i^{r-1}$ 是映射 $\varphi:D^{p,q}\to H^n$ 的核。于是
$$E_\infty^{p,q}=\frac{jD^{p,q}}{j(\ker\varphi)}\cong\frac{D^{p,q}}{\ker j+\ker\varphi}=\frac{D^{p,q}}{iD^{p+1,q-1}+\ker\varphi}.$$
$\varphi$ 把它同构地送到 $\varphi(D^{p,q})/\varphi(iD^{p+1,q-1})=F^pH^n/F^{p+1}H^n$。最后，$p$ 充分大时 $D^{p,n-p}=0$，故 $F^pH^n=0$；$p$ 充分小时 $D^{p,n-p}=H^n$，故 $F^pH^n=H^n$。过滤有限。$\blacksquare$

> 导出偶仍是正合偶，这个递推机制在这里化为 $Z_r$、$B_r$ 的两条链。
