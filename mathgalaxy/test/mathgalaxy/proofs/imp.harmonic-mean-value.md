# 全纯圆周均值取实部与极坐标均值引理
`imp.harmonic-mean-value` · 推出 · strong 边 · 根 `../`

`thm.harmonic-conjugate` 调和函数的共轭 + `prop.holomorphic-mean-value` 全纯函数的平均值公式 + `prop.circle-to-area-mean` 圆周均值推出面积均值 → `thm.harmonic-mean-value` 调和函数的均值性质

**第一步：把 $u$ 写成全纯函数的实部。** 由调和共轭存在定理在圆盘上的情形，有 $B(a,R)$ 上的全纯函数 $f$ 使 $u = \operatorname{Re} f$。

**第二步：圆周平均。** `prop.holomorphic-mean-value` 用于 $B(a,R)$ 上全纯的 $f$ 与 $r<R$，给出 $f(a)=\frac1{2\pi}\int_0^{2\pi}f(a+r e^{i\theta})\,\mathrm d\theta$。取实部即得 $u(a)$ 等于所求圆周平均。该式对任意 $0<r<R$ 成立。

**第三步：面积平均。** 对闭圆盘上的连续 $u$，由 `prop.circle-to-area-mean` 立即得到所求面积公式。
