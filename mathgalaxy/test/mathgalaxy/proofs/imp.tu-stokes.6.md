# 一元微积分基本定理 $\implies$ Stokes 定理
`imp.tu-stokes` · 推出 · strong 边 · 根 `../`

`def.integral-form` 形式的积分 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `thm.smooth-partition-unity` 光滑单位分解 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `thm.stokes` Stokes 定理

**逐项积分。** 对 $i<n$，$x^{i}$ 的取值范围是全直线，$f_{i}$ 紧支，由 Fubini 定理与一元微积分基本定理 $\int_{\mathbb{H}^{n}}\partial_{i}f_{i}\,\mathrm{d}x^{1}\cdots\mathrm{d}x^{n} = 0$。$i = n$ 时 $x^{n}$ 从 $-\infty$ 到 $0$：

$$\int_{\mathbb{H}^{n}}\partial_{n}f_{n}\ \mathrm{d}x^{1}\cdots\mathrm{d}x^{n} = \int_{\mathbb{R}^{n-1}}f_{n}(x^{1},\ldots,x^{n-1},0)\,\mathrm{d}x^{1}\cdots\mathrm{d}x^{n-1}.$$

> 续见 proofs/imp.tu-stokes.7.md
