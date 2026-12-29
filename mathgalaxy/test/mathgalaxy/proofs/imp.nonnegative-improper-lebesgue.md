# 非负连续函数的半轴积分
`imp.nonnegative-improper-lebesgue` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.mct` 单调收敛定理 + `def.improper-integral` 反常积分 → `prop.nonnegative-improper-lebesgue` 非负连续函数的半轴积分

有限闭区间上的连续函数 Riemann 可积，由 `prop.riemann-implies-lebesgue` 知两种积分相同。在半轴上取 $f_n=f\mathbf1_{[0,n]}$，则 $0\le f_n\uparrow f$。由 `thm.mct` 得到以正整数为截断点的等式。对实数 $R$，以相邻两个整数夹住它，非负性使对应积分也被夹住，故极限相同。最后用 `def.improper-integral` 即得。
