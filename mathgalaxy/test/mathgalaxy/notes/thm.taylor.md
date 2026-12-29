# Taylor 公式　`thm.taylor`　·　说明
根 `../`

Taylor 多项式是次数至多为 $n$ 的多项式，近似误差由余项给出。若两点之间有 $|f^{(n+1)}|\le M$，则误差绝对值至多为 $\frac{M|x-x_0|^{n+1}}{(n+1)!}$。当 $n=0$ 时，公式即 Lagrange 中值定理。

实值条件不可省，复值函数一般没有这样的单个中间点。若最高阶导数连续，可改用 `thm.taylor-integral-remainder`，它对实部和虚部分别成立。
