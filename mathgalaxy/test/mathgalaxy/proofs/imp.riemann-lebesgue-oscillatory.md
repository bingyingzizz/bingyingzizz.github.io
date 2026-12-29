# 阶梯函数逼近
`imp.riemann-lebesgue-oscillatory` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `def.riemann-sum` Riemann 和 + `thm.riemann-criterion` 可积的振幅判据 → `thm.riemann-lebesgue` Riemann–Lebesgue 引理

只需对实值 $f$ 证明（复值时分实部、虚部）。

① **阶梯函数。** 设 $\psi = \sum_{k} c_{k}\,\mathbf{1}_{(x_{k-1}, x_{k}]}$。直接算

$$\int_{a}^{b} \psi(x)\,e^{i\lambda x}dx = \sum_{k} c_{k}\,\frac{e^{i\lambda x_{k}} - e^{i\lambda x_{k-1}}}{i\lambda} ,$$

模不超过 $\frac{2\sum_{k}|c_{k}|}{|\lambda|} \to 0$。

② **$L^1$ 逼近。** 给定 $\varepsilon>0$。由 Riemann 判据（`thm.riemann-criterion`），有分割 $P$ 使 $U(f,P)-L(f,P)<\varepsilon/2$。在每个子区间上令 $\psi$ 取 $f$ 在该子区间（闭区间）上的下确界。则 $f-\psi$ 可积、除分点外非负，且

$$\int_a^b|f-\psi|\,dx\le U(f,P)-L(f,P)<\frac\varepsilon2 .$$

③ **合并。**

> 续见 proofs/imp.riemann-lebesgue-oscillatory.2.md
