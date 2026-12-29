# 用局部化的正合性检测核与余核
`imp.module-map-injective-surjective-local` · 推出 · strong 边 · 根 `../`

`thm.module-localization-exact` 局部化是正合的 + `prop.module-zero-is-local` 零模是局部性质 + `prop.maximal-prime` 极大理想是素理想 + `prop.module-kernel-image` 核与像的子模性质 + `prop.quotient-module-construction` 商模的运算与自然投影 → `prop.module-map-injective-surjective-local` 单射与满射是局部性质

若 $\varphi$ 满，则 $C=0$，每个 $C_{\mathfrak p}=0$，故每个 $\varphi_{\mathfrak p}$ 满，从而每个 $\varphi_{\mathfrak m}$ 满。若所有 $\varphi_{\mathfrak m}$ 满，则每个 $C_{\mathfrak m}=0$，由零模是局部性质得 $C=0$，即 $\varphi$ 满。 ∎

> 所证结论：模同态是单射，当且仅当它在每个极大理想处的局部化是单射，也当且仅当在每个素理想处如此。满射的结论相同。
