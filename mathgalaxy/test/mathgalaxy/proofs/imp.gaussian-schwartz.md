# 逐阶求导得到多项式与 Gauss 函数的乘积
`imp.gaussian-schwartz` · 推出 · strong 边 · 根 `../`

`def.schwartz-space` Schwartz 空间 + `thm.derivative-rules` 求导法则 + `thm.elementary-derivatives` 初等函数的导数 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间

由 $(\exp x)'=\exp x$ 与链式、乘积法则（`thm.elementary-derivatives`，`thm.derivative-rules`）归纳得 $g_a^{(n)}(x)=P_n(x)e^{-ax^2}$，$P_0=1$，$P_{n+1}=P_n'-2axP_n$，所以 $P_n$ 是次数 $n$ 的多项式，$g_a$ 光滑。给定 $k,n$，存在 $C$ 使 $|x|^k|P_n(x)|\le C(1+x^2)^m$，其中 $m=\lceil(k+n)/2\rceil$。取指数函数的幂级数（`def.exp-function`，各项非负）得 $e^{ax^2}\ge(ax^2)^m/m!$。当 $|x|\ge1$：$(1+x^2)^m\le(2x^2)^m$，故 $(1+x^2)^me^{-ax^2}\le 2^mm!\,a^{-m}$；当 $|x|\le1$：$(1+x^2)^me^{-ax^2}\le2^m$。所以 $\sup|x|^k|g_a^{(n)}|<\infty$。$K_\delta=\delta^{-1/2}g_{\pi/\delta}$ 是常数

> 续见 proofs/imp.gaussian-schwartz.2.md
