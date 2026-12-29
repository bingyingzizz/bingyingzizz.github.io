# 幂级数的逐项运算　`thm.power-series-analytic`　·　说明
根 `../`

一般能保证在收敛区间内局部一致收敛。是否能在整个区间上一致收敛要另判。例如 $\sum_{n\ge1}x^n/n^2$ 由 Weierstrass 判别法在 $[-1,1]$ 上一致收敛，而 $\sum_{n\ge1}x^n$ 的通项在 $(-1,1)$ 上不一致趋于零。

逐项求导不改变收敛半径，因此在开区间 $|x-x_0|<R$ 上可反复求导，系数为 $a_n=f^{(n)}(x_0)/n!$。

若区间含有收敛端点，实系数的逐项积分见 `cor.power-series-integral-at-convergent-endpoints`。复系数时对实部和虚部分别应用该结论。复自变量情形见 `thm.complex-power-series-derivative`。在端点求单侧导数时可另检验导数级数，见 `prop.power-series-endpoint-derivative`。
