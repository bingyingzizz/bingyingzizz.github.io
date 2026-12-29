# 一元微积分基本定理 $\implies$ Stokes 定理
`imp.tu-stokes` · 推出 · strong 边 · 根 `../`

`def.integral-form` 形式的积分 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `thm.smooth-partition-unity` 光滑单位分解 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `thm.stokes` Stokes 定理

$\sum_{\alpha}\mathrm{d}\rho_{\alpha}\wedge\omega = \mathrm{d}\bigl(\sum_{\alpha}\rho_{\alpha}\bigr)\wedge\omega = 0$，故
$$\mathrm{d}\omega = \sum_{\alpha}\mathrm{d}(\rho_{\alpha}\omega).$$
若对每个在单个卡里有紧支的 $(n-1)$-形式 $\eta$ 已证 $\int_{M}\mathrm{d}\eta = \int_{\partial M}\eta$，则 

> 续见 proofs/imp.tu-stokes.3.md
