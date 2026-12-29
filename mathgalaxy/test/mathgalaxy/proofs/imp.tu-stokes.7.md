# 一元微积分基本定理 $\implies$ Stokes 定理
`imp.tu-stokes` · 推出 · strong 边 · 根 `../`

`def.integral-form` 形式的积分 + `def.exterior-derivative` 外微分（欧氏开集） + `prop.exterior-derivative-laws` 欧氏开集上的外微分运算律 + `prop.pullback-forms` 拉回（开集间） + `thm.smooth-partition-unity` 光滑单位分解 + `thm.fubini-tonelli` Fubini 定理 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `thm.stokes` Stokes 定理

**边界一侧与定向。** 在边界 $\{x^{n}=0\}$ 上含 $\mathrm{d}x^{n}$ 的项为零，所以 $\eta|_{\partial\mathbb{H}^{n}} = (-1)^{n-1}f_{n}(x^{1},\ldots,x^{n-1},0)\,\mathrm{d}x^{1}\wedge\cdots\wedge\mathrm{d}x^{n-1}$。外法向是 $\partial_{n}$，正维边界的基 $(v_1,\ldots,v_{n-1})$ 取正向当且仅当 $(\partial_n,v_1,\ldots,v_{n-1})$ 为 $\mathbb{H}^{n}$ 的正向基；把 $e_{n}$ 从 $(e_{n},e_{1},\ldots,e_{n-1})$ 的首位挪到末位要经过 $n-1$ 次相邻对换，所以坐标 $(x^{1},\ldots,x^{n-1})$ 的标准定向与诱导定向相差 $(-1)^{n-1}$。一维时标准负半

> 续见 proofs/imp.tu-stokes.8.md
