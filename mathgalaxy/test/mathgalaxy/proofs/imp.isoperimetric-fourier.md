# 对坐标函数用 Parseval 等式
`imp.isoperimetric-fourier` · 推出 · strong 边 · 根 `../`

`prop.integration-by-parts` 分部积分 + `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式 + `def.derivative` 导数 + `lem.planar-divergence-c1` 正则连续可导边界的平面散度公式 + `prop.unit-speed-parametrization` 单位速参数的存在与唯一性 → `thm.isoperimetric-fourier` 等周不等式的 Fourier 形式

设 $a_n,b_n$ 为 $x,y$ 的 Fourier 系数。由 `prop.integration-by-parts`，周期性使端点项相消，故 $x',y'$ 的系数为 $ina_n,inb_n$。由 `cor.fourier-parseval-riemann` 与弧长条件，
$$\sum_n n^2\bigl(|a_n|^2+|b_n|^2\bigr)=1.$$
由 Parseval 等式的极化形式，即对 $f\pm g$ 与 $f\pm ig$ 各用一次 Parseval 相减，$A$ 等于 $\pi$ 乘以 $\bigl|i\sum_n n(a_n\overline{b_n}-b_n\overline{a_n})\bigr|$。

该和不超过 $\sum 2|n|\,|a_n|\,|b_n|\le\sum|n|(|a_n|^2+|b_n|^2)\le\sum n^2(|a_n|^2+|b_n|^2)=1$，故 $A\le\pi$。

> 续见 proofs/imp.isoperimetric-fourier.2.md
