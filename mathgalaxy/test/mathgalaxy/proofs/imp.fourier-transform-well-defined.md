# $|e^{i\theta}|=1$ 与 $f\in L^1$
`imp.fourier-transform-well-defined` · 推出 · strong 边 · 根 `../`

`lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.integral-abs-ineq` 积分绝对值不等式 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 → `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定

被积函数是连续函数的乘积，故可测（`cor.continuous-measurable`）。对实数 $\theta$，$\overline{\exp(i\theta)}=\exp(-i\theta)$（幂级数逐项取共轭，`def.exp-function`），所以 $|\exp(i\theta)|^2=\exp(i\theta)\exp(-i\theta)=\exp(0)=1$。于是 $|f(x)e^{-2\pi ix\xi}|=|f(x)|$，由 `lem.schwartz-integrable-bounded`（$n=k=0$）可积。积分的绝对值不等式给 $|\hat f(\xi)|\le\|f\|_1$。∎
