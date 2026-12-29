# Newman 解析定理　`lem.newman-tauberian`　·　说明
根 `../`

**围道积分中的权因子。** 取 $W(z)=1+z^2/R^2$，记 $g_T$ 为把积分上限截到 $T$ 所得的变换。由于 $W(0)=1$，乘上它不改变 $(g(z)-g_T(z))e^{Tz}/z$ 在原点的留数。在圆周 $|z|=R$ 上，$W(z)=2z\operatorname{Re}z/R^2$，因而它在圆与虚轴的两个交点的零点恰好抵消半圆估计中的 $1/|\operatorname{Re}z|$。

**边界上的延拓不可省略。** 证明只要求 $g$ 在**每个**闭半圆盘 $\{|z|\le R,\ \operatorname{Re}z\ge0\}$ 的某个邻域上全纯；对素数定理的 $g$，这由 $\zeta$ 在 $\operatorname{Re}s=1$ 无零点得到。若只有「$g$ 在 $\operatorname{Re}z>0$ 全纯」，结论一般不成立：$f(t)=\sin t$ 有界，$g(z)=1/(z^{2}+1)$ 在虚轴有极点，而 $\int_{0}^{T}\sin t\,\mathrm{d}t$ 不收敛。
