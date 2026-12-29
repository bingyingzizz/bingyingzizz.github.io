# Taylor 级数与余项　`def.taylor-series-remainder`　·　说明
根 `../`

余项可按不同假设写成 Lagrange 余项、Peano 余项或积分余项，这时阶数 $n$ 固定。讨论 Taylor 级数时则固定 $x\in I$，让 $n\to\infty$。由部分和的定义，级数在 $x$ 处收敛到 $f(x)$ 当且仅当 $R_n(x)\to0$。

无限次可导本身并不保证这一点。令 $f(0)=0$，$x\ne0$ 时 $f(x)=e^{-1/x^2}$。它在 $x\ne0$ 处的各阶导数都是 $1/x$ 的多项式乘以 $e^{-1/x^2}$，除以 $x$ 后仍随 $x\to0$ 趋于零，故 $f$ 在零点的各阶导数都为零。它的 Taylor 级数恒为零，而 $f(x)>0$ 对 $x\ne0$ 成立。

一个充分条件是各阶导数有共同的界，见 `thm.taylor-series-bounded-derivatives`。
