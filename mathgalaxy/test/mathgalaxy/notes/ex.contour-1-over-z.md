# ∮dz/z　`ex.contour-1-over-z`　·　说明
根 `../`

由 `def.winding-number`，这个积分除以 $2\pi i$ 就是绕数。一般分段光滑闭路的整数性见 `prop.winding-integral`。

限制到单位圆后，$\mathrm dz/z$ 的虚部是实形式 $x\,\mathrm dy-y\,\mathrm dx$。圆周是一维流形，故它是 `def.closed-form` 所说的闭形式。它沿正向圆周积分为 $2\pi$，而 `def.exact-form` 中的恰当形式沿闭路积分为零，所以得到非零的实 de Rham 上同调类，见 `ex.h1-circle`。

函数 $1/z$ 的留数为 $1$，而 $\sin z/z$ 在原点满足 `thm.riemann-removable` 的条件，补值后全纯，其单位圆积分为零。
