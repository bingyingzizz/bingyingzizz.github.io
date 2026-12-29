# 对 $\iota_{X}\mathrm{d}V$ 用 Stokes $\implies$ 散度定理
`imp.spivak-divergence-theorem` · 推出 · strong 边 · 根 `../`

`prop.divergence-calculus` 散度的坐标式与乘积律 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `def.boundary-orientation` 边界的诱导定向 + `def.interior-product` 内乘 + `thm.stokes` Stokes 定理 → `thm.divergence-theorem` 散度定理

零维时向量场与散度均为零且边界为空。以下设 $n\ge1$。令 $\omega=\iota_X\mathrm dV_g$。由散度的外微分刻画，
$$\mathrm d\omega=(\operatorname{div}_g X)\,\mathrm dV_g.$$
这是全局光滑的 $(n-1)$-形式；$M$ 紧致且定向，故符合 `thm.stokes` 的紧支及边界假设，于是
$$\int_M(\operatorname{div}_gX)\mathrm dV_g=\int_M\mathrm d\omega=\int_{\partial M}i^*\omega,$$
其中 $i:\partial M\hookrightarrow M$ 为含入。

> 续见 proofs/imp.spivak-divergence-theorem.2.md
