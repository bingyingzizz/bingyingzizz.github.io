# 一元微积分基本定理 $\implies$ Stokes 定理
`imp.tu-stokes` · 推出 · strong 边 · 根 `../`

`def.integral-form` 形式的积分 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `thm.smooth-partition-unity` 光滑单位分解 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `thm.stokes` Stokes 定理

$\int_{M}\mathrm{d}\omega = \sum_{\alpha}\int_{M}\mathrm{d}(\rho_{\alpha}\omega) = \sum_{\alpha}\int_{\partial M}\rho_{\alpha}\omega = \int_{\partial M}\omega$（单位分解局部有限，故只有有限项与紧支集相交；这里没有「内部边界」要处理）。又 $\mathrm{d}$ 与拉回交换（`prop.pullback-forms`），经 $\varphi_{\alpha}^{-1}$ 把 $\eta$ 搬到 $\mathbb{H}^{n}$，在图卡外延拓为零。若图卡反向，流形积分和按外向在前定向的边界积分同时变号；这也适用于一维流形的负向端点。因此只需按标准定向，对 $\mathbb{H}^{n}$ 里紧

> 续见 proofs/imp.tu-stokes.4.md
