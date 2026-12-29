# Lebesgue 判据 $\implies$ Riemann 积分是 Lebesgue 积分的特例
`imp.riemann-implies-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测 + `def.integrable` 可积 / L¹ + `thm.darboux-criterion` Darboux 判据 + `thm.completion` 测度完备化定理 + `def.integral-simple` 简单函数的积分 + `def.integral-nonneg` 非负函数的积分 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 → `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积

$$L(f,P)\le\int_{[a,b]} f\,\mathrm dm\le U(f,P).$$
对左端取上确界、右端取下确界，Darboux 判据说明两者同为 Riemann 积分，故两种积分相等。若 $a=b$，两者均为零。

> 续见 proofs/imp.riemann-implies-lebesgue.5.md
