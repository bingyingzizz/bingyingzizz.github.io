# 由快速衰减消去两端的边界项
`imp.schwartz-integration-by-parts` · 推出 · strong 边 · 根 `../`

`lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.integration-by-parts` 分部积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.dct` 控制收敛定理 → `lem.schwartz-integration-by-parts` Schwartz 函数在全实轴上的分部积分

由 `lem.schwartz-integrable-bounded`，$f,f'\in L^1$，故 $|f'g|,|fg'|$ 可积。对实部与虚部用 `prop.integration-by-parts` 并用 `prop.riemann-implies-lebesgue` 转为 Lebesgue 积分，得到
$$\int_{-M}^M f'g=[fg]_{-M}^M-\int_{-M}^M fg'.$$
记 $p_{0,1}(f)=\sup_x|xf(x)|$。边界项的模至多 $2\|g\|_\infty p_{0,1}(f)/M\to0$。两个积分分别由上述可积函数控制，由 `thm.dct` 取极限即得。
