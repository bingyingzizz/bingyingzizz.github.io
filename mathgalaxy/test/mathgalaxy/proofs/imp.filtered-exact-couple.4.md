# 过滤复形的长正合列组成正合偶
`imp.filtered-exact-couple` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 + `thm.exact-couple-spectral` 正合偶给出谱序列 + `thm.long-exact` 长正合列 + `prop.induced-cohomology-filtration` 上同调的诱导过滤 → `prop.filtered-complex-exact-couple` 过滤复形给出正合偶

**收敛。** 设过滤两侧有界。$p$ 充分大时 $F^pK^n=0$，故 $D_1^{p,n-p}=0$。$p$ 充分小时 $F^pK$ 在次数 $n-1,n$ 上取全项，由 `prop.induced-cohomology-filtration`，$H^n(F^pK)\to H^n(K)$ 是同构，所以相邻两层之间的 $i$ 也是同构，稳定值为 $H^n(K)$。`thm.exact-couple-spectral` 给出 $E_\infty^{p,q}\cong F^pH^n/F^{p+1}H^n$，其中 $F^pH^n=\operatorname{im}(H^n(F^pK)\to H^n(K))$。按该定理证明中的同构，闭链 $x\in F^pK^n$ 在 $E_\infty^{p,q}$ 中的类对应 $[x]\in F^pH^n$ 在商中的类。$\blacksquare$

> 直接构造与导出偶的递推采用不同的代表元。分母中的 $Z_{r-1}^{p+1,q-1}$ 记录提高一层过滤后代表同一类所带来的不确定性。
