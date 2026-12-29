# Taylor 公式（Peano 余项）　`prop.taylor-peano`　·　说明
根 `../`

Peano 余项描述用 Taylor 多项式近似时误差的阶。比如 $\sin x=x-x^3/6+o(x^3)$，因此
$$\lim_{x\to0}\frac{\sin x-x}{x^3}=-\frac16.$$
若要估计某个固定点处的误差，还需更多信息。例如用 Lagrange 余项时，可以在连接两点的区间上估计下一阶导数。
