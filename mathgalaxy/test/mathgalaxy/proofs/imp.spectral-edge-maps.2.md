# 由微分双次数确定第一象限边界上的稳定项
`imp.spectral-edge-maps` · 推出 · strong 边 · 根 `../`

`def.spectral-sequence` 谱序列 + `def.filtration` 过滤 → `prop.spectral-edge-maps` 谱序列的边缘映射

**收敛靶。** 由收敛，$\operatorname{Gr}^pH^n\cong E_\infty^{p,n-p}$，只有 $0\le p\le n$ 时可能非零。过滤有限，故 $F^0H^n=H^n$，$F^{n+1}H^n=0$。于是
$$E_\infty^{n,0}\cong F^nH^n,\qquad E_\infty^{0,n}\cong H^n/F^1H^n.$$
与前两段的态射复合，就得到两类边缘映射及所述的像与核。

**同构条件。** 底行的边缘映射满，当且仅当 $F^nH^n=H^n$，即 $\operatorname{Gr}^pH^n=0$ 对 $0\le p<n$ 成立。左列的边缘映射单，当且仅当 $F^1H^n=0$，即 $\operatorname{Gr}^pH^n=0$ 对 $0<p\le n$ 成立。再与单性、满性条件合并。

> 续见 proofs/imp.spectral-edge-maps.3.md
