# Lebesgue 判据 $\implies$ Riemann 积分是 Lebesgue 积分的特例
`imp.riemann-implies-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测 + `def.integrable` 可积 / L¹ + `thm.darboux-criterion` Darboux 判据 + `thm.completion` 测度完备化定理 + `def.integral-simple` 简单函数的积分 + `def.integral-nonneg` 非负函数的积分 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 → `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积

设 $a<b$，任取分割 $P$。在各闭子区间上取 $f$ 的下确界与上确界，用这两组常数分别定义阶梯函数 $\varphi,\psi$。相邻两段的公共端点只分配给其中一段，这样处处有 $\varphi\le f\le\psi$。按各段的长度求和，两阶梯函数的 Lebesgue 积分分别为下和与上和。由积分的保序性，


> 续见 proofs/imp.riemann-implies-lebesgue.4.md
