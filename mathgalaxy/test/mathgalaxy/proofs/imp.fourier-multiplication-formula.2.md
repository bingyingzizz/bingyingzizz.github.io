# 绝对可积，故可用 Fubini 交换二重积分
`imp.fourier-multiplication-formula` · 推出 · strong 边 · 根 `../`

`prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.fourier-multiplication-formula` Fourier 变换的双线性配对公式（乘法公式）

$H\in L^1(\mathbb R^2)$。对实部、虚部分别用 Fubini 定理：
$$\int f(x)\Bigl(\int g(y)e^{-2\pi ixy}dy\Bigr)dx=\int g(y)\Bigl(\int f(x)e^{-2\pi ixy}dx\Bigr)dy,$$
左边是 $\int f(x)\hat g(x)dx$，右边是 $\int g(y)\hat f(y)dy$。两边外层积分绝对收敛，因 $|\hat g|\le\|g\|_1$、$|\hat f|\le\|f\|_1$（`prop.fourier-transform-well-defined`）且 $f,g\in L^1$。把右边的变量记为 $\xi$ 即所求。公式中没有复共轭；它是双线性配对的对称性，不是乘积 $fg$

> 续见 proofs/imp.fourier-multiplication-formula.3.md
