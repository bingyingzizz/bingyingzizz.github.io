# 把核同余识别为子模的陪集
`imp.first-iso-module` · 推出 · strong 边 · 根 `../`

`thm.first-iso-algebra` 第一同构定理 + `prop.module-kernel-image` 核与像的子模性质 + `def.quotient-module` 商模 + `def.module-hom` 模同态 → `thm.first-iso-module` 模的第一同构定理

加法、取负、零元及对每个 $r\in R$ 的一元运算 $m\mapsto rm$ 给出左模的运算，左模公理都是这些运算间的恒等式，故一般定理的假设成立。模同态保持这些运算。由模同态的核与像的性质，核与像分别是定义域与陪域的子模。

由于 $f(x)=f(y)$ 当且仅当 $f(x-y)=0$，核同余的类恰好是 $\ker f$ 的陪集。商上的加法与标量乘法正是商模的运算。由第一同构定理的一般形式，把每个陪集送到其代表元的像就得到所求模同构。

> 设 $R$ 是含幺环，$f:M\to N$ 是左 $R$-模同态。核 $\ker f$ 是 $M$ 的子模，像 $f(M)$ 是 $N$ 的子模。映射 $m+\ker f\mapsto f(m)$ 给出从商模 $M/\ker f$ 到 $f(M)$ 的典范左 $R$-模同构。
