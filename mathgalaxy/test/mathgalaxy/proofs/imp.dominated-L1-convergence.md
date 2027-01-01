# 对差的绝对值用控制收敛定理
`imp.dominated-L1-convergence` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `prop.integrable-domination` 可积控制判据 + `def.ae-convergence` 几乎处处收敛 + `prop.measure-basic` 测度的基本性质 → `cor.dominated-L1-convergence` 可积控制下的几乎处处收敛蕴含 L¹ 收敛

收敛失效的点和各个控制不等式失效的点，分别含于可数个零集，它们的并仍为零集。在其外令 $n\to\infty$ 得 $|f|\le g$，由 `prop.integrable-domination`，各项与极限均可积。又 $|f_n-f|\to0$ 且 $|f_n-f|\le 2g$ 几乎处处成立，对这个差的模应用控制收敛定理即得。
