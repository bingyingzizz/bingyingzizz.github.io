# 一元微积分基本定理 $\implies$ Stokes 定理
`imp.tu-stokes` · 推出 · strong 边 · 根 `../`

`def.integral-form` 形式的积分 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `thm.smooth-partition-unity` 光滑单位分解 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `thm.stokes` Stokes 定理

**化到单个卡。** 取覆盖流形的图卡（每张卡上定向符号恒定） $(U_{\alpha},\varphi_{\alpha})$（$\varphi_{\alpha}(U_{\alpha})$ 是 $\mathbb{H}^{n} = \{x^{n}\le 0\}$ 中的开集）与从属的光滑单位分解 $\{\rho_{\alpha}\}$（$\operatorname{supp}\rho_{\alpha}\subseteq U_{\alpha}$ ，只需保留与紧支集相交的有限项）。在每张卡的内部用 `prop.exterior-derivative-laws` 的乘积法则，光滑到边界时等式由连续性延至边界。因 $\sum_{\alpha}\rho_{\alpha}=1$，

> 续见 proofs/imp.tu-stokes.2.md
