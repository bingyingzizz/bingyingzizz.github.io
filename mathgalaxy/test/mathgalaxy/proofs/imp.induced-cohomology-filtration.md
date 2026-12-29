# 把子复形的闭链与边界写在原复形中
`imp.induced-cohomology-filtration` · 推出 · strong 边 · 根 `../`

`def.cohomology` 同调 + `def.cycle` 闭链 + `def.boundary` 边缘 → `prop.induced-cohomology-filtration` 上同调的诱导过滤

子复形的微分是 $d$ 的限制，且 $F^pK^{n+1}\to K^{n+1}$ 单，故由 `def.cycle`，$Z^n(F^pK)=Z^n(K)\cap F^pK^n$。由 `def.boundary`，$B^n(F^pK)=d(F^pK^{n-1})$。

**第一条。** 按 `def.cohomology`，$Z^n(F^pK)\to H^n(F^pK)$ 满。所以 $H^n(F^pK)\to H^n(K)$ 的像等于 $Z^n(K)\cap F^pK^n$ 在 $Z^n(K)/B^n(K)$ 中的像，即所列公式。$F^pK^n$ 随 $p$ 递降，故这些像也递降。对 $f$，$H^n(F^pK)\to H^n(K)\to H^n(L)$ 等于 $H^n(F^pK)\to H^n(F^pL)\to H^n(L)$，故前者的像落在 $F^pH^n(L)$ 中。

**第二条。** 若 $F^pK^n=K^n$，公式的分子为 $Z^n(K)$，商就是 $H^n(K)$。若 $F^pK^n=0$，分子为 $B^n(K)$，商为零。$K^n$ 的过滤有限时，对充分小和充分大的 $p$ 分别用这两种情形。

> 续见 proofs/imp.induced-cohomology-filtration.2.md
