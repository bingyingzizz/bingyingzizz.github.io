# 级数收敛　`def.series`　·　说明
根 `../`

测度的**可数可加**性与非负函数积分的**逐项**性质都使用非负项级数。非负项级数有限子和的上确界表示及重排不变性见 `prop.nonnegative-series-finite-subsum`。

复级数收敛等价于实部和虚部的部分和分别收敛，因为 $\max\{|x|,|y|\}\le |x+iy|\le |x|+|y|$。

实级数绝对收敛当且仅当每一种重排都收敛且和相同。条件收敛的实级数既有保持原和的重排，也有改变和或使级数发散的重排。绝对收敛与条件收敛的情形分别见 `thm.rearrangement` 与 `thm.riemann-rearrangement`。
