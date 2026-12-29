# Lebesgue 判据 $\implies$ Riemann 积分是 Lebesgue 积分的特例
`imp.riemann-implies-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测 + `def.integrable` 可积 / L¹ + `thm.darboux-criterion` Darboux 判据 + `thm.completion` 测度完备化定理 + `def.integral-simple` 简单函数的积分 + `def.integral-nonneg` 非负函数的积分 + `cor.integer-rational-countable` ℤ 与 ℚ 可数 → `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积

设 $f$ 在 $[a,b]$ 上有界且 Riemann 可积。由 Lebesgue 判据，不连续点集 $D$ 是零测集。对任意开集 $U\subseteq\mathbb R$，令 $O$ 为 $f^{-1}(U)$ 在区间内的相对内部。属于原像的每个连续点都属于 $O$，所以 $f^{-1}(U)\setminus O\subseteq D$。相对开集是 Borel 集，零测集的子集由 Lebesgue 测度的完备

> 续见 proofs/imp.riemann-implies-lebesgue.2.md
