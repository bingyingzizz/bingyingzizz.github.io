# 用局部化的正合性检测核与余核
`imp.module-map-injective-surjective-local` · 推出 · strong 边 · 根 `../`

`thm.module-localization-exact` 局部化是正合的 + `prop.module-zero-is-local` 零模是局部性质 + `prop.maximal-prime` 极大理想是素理想 + `prop.module-kernel-image` 核与像的子模性质 + `prop.quotient-module-construction` 商模的运算与自然投影 → `prop.module-map-injective-surjective-local` 单射与满射是局部性质

若 $\varphi$ 单，则 $K=0$，每个 $K_{\mathfrak p}=0$，故每个 $\varphi_{\mathfrak p}$ 单。极大理想都是素理想，所以每个 $\varphi_{\mathfrak m}$ 单。若所有 $\varphi_{\mathfrak m}$ 单，则每个 $K_{\mathfrak m}=0$，由零模是局部性质得 $K=0$，即 $\varphi$ 单。

> 续见 proofs/imp.module-map-injective-surjective-local.5.md
