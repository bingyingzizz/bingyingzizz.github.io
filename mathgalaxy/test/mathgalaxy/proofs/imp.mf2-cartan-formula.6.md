# 比较与外微分交换的零次导子在函数上的作用
`imp.mf2-cartan-formula` · 推出 · strong 边 · 根 `../`

**(3) 两者都与 $\mathrm{d}$ 交换。** $D\mathrm{d} = \mathrm{d}\iota_{X}\mathrm{d} + \iota_{X}\mathrm{d}^{2} = \mathrm{d}\iota_{X}\mathrm{d}$，而 $\mathrm{d}D = \mathrm{d}^{2}\iota_{X} + \mathrm{d}\iota_{X}\mathrm{d} = \mathrm{d}\iota_{X}\mathrm{d}$（用了 $\mathrm{d}^{2} = 0$），故 $D\mathrm{d} = \mathrm{d}D$。

$\mathcal{L}_{X}\mathrm{d} = \mathrm{d}\mathcal{L}_{X}$：两边都是对 $t$ 求导，而 $\varphi_{t}^{\ast}\mathrm{d} = \mathrm{d}\varphi_{t}^{\ast}$（拉回与外微分交换，`prop.pullback-form-manifold`；各系数光滑，时间与空间偏导可交换）。

**(4) 在函数上相等。** 对 $f \in C^{\infty}(M)$，零次形式的内乘按约定为零，故 $Df = \mathrm{d}\bigl(\iota_{X}f\bigr) + \iota_{X}\mathrm{d}f = 0 + \mathrm{d}f(X) = Xf$。由 `prop.lie-derivative-laws`，$\mathcal{L}_{X}f=Xf$，两者相等。

> 续见 proofs/imp.mf2-cartan-formula.7.md
