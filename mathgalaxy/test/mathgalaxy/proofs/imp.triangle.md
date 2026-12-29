# 绝对值的基本估计与加法保序
`imp.triangle` · 推出 · strong 边 · 根 `../`

`prop.abs-properties` 绝对值的运算性质 + `prop.order-rules` 序与四则运算 + `thm.induction` 归纳原理与递推定义 → `thm.triangle` 三角不等式

由绝对值的运算性质，$-|x|\le x\le |x|$，$-|y|\le y\le |y|$。由加法保序，两式相加得到

$$-(|x|+|y|)\le x+y\le |x|+|y|.$$

令 $c=|x|+|y|\ge0$，由等价条件 $|t|\le c\iff-c\le t\le c$ 得 $|x+y|\le |x|+|y|$。

把 $x$ 换成 $x-y$ 得 $|x|-|y|\le |x-y|$；交换 $x,y$ 并用 $|-t|=|t|$ 得 $|y|-|x|\le |x-y|$。再次应用绝对值的等价条件，就得到反三角不等式。

有限和版本由归纳：$n=1$ 时为等式，归纳步对前 $n-1$ 项之和与最后一项应用两项不等式。
