# 绝对可积，故可用 Fubini 交换二重积分
`imp.fourier-multiplication-formula` · 推出 · strong 边 · 根 `../`

`prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.fourier-multiplication-formula` Fourier 变换的双线性配对公式（乘法公式）

令 $H(x,y)=f(x)g(y)e^{-2\pi ixy}$。它是连续函数的乘积，故在 $\mathbb R^2$ 上可测（`cor.continuous-measurable`）。复指数的模为一：对实数 $\theta$，$\overline{\exp(i\theta)}=\exp(-i\theta)$（`def.exp-function` 的幂级数逐项取共轭），$|\exp(i\theta)|^2=\exp(i\theta)\exp(-i\theta)=\exp0=1$。所以 $|H(x,y)|=|f(x)||g(y)|$，由 `thm.tonelli`：$\iint|H|=\|f\|_1\|g\|_1<\infty$（`lem.schwartz-integrable-bounded`），故 

> 续见 proofs/imp.fourier-multiplication-formula.2.md
