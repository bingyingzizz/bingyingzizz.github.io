# 用局部化的正合性检测核与余核
`imp.module-map-injective-surjective-local` · 推出 · strong 边 · 根 `../`

`thm.module-localization-exact` 局部化是正合的 + `prop.module-zero-is-local` 零模是局部性质 + `prop.maximal-prime` 极大理想是素理想 + `prop.module-kernel-image` 核与像的子模性质 + `prop.quotient-module-construction` 商模的运算与自然投影 → `prop.module-map-injective-surjective-local` 单射与满射是局部性质

记核 $\ker\varphi$ 为 $K$，余核记为 $C=N/\varphi(M)$，$K\to M$ 为包含映射，$N\to C$ 为商映射。序列 $0\to K\to M\to N$ 在 $K$ 与 $M$ 处正合，序列 $M\to N\to C\to0$ 在 $N$ 与 $C$ 处正合。零模的分式都为零，所以局部化后两端的零模仍为零。对素理想 $\mathfrak p$，把 $K$ 的局部化 $(\ker\varphi)_{\mathfrak p}$ 简记为 $K_{\mathfrak p}$，把余核的局部化记为 

> 续见 proofs/imp.module-map-injective-surjective-local.2.md
