# 近一致收敛　`def.almost-uniform-convergence`　·　说明
根 `../`

集合 $E$ 可以随 $\varepsilon$ 改变，未必能取成零集。例如在 $[0,1]$ 上取 Lebesgue 测度，$x^n$ 在每个 $[0,1-\varepsilon/2]$ 上一致收敛到零，故近一致收敛到零。但去掉任何零集后，$x^n$ 在余下部分的上确界仍为一，所以不能在某个零集之外一致收敛。

在某个零集之外一致收敛是更强的条件，它对应本性上确界范数下的收敛，见 `thm.linf-properties` 第 (c) 项。
