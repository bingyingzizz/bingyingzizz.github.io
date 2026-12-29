# 代入球面同调公式并以周期检验恰当性
`imp.h1-circle-period` · 推出 · strong 边 · 根 `../`

`thm.sphere-homology` 球面的同调 + `def.de-rham-complex` de Rham 上同调 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `ex.h1-circle` 圆周的一阶同调与上同调

在球面同调公式中取 $n=1$ 即得所述整同调。圆周一维，所有一形式都闭。沿 $t\mapsto(\cos t,\sin t)$ 拉回后，一形式写成 $a(t)\,\mathrm dt$，其中 $a$ 光滑且以 $2\pi$ 为周期。若形式恰当，则 $a$ 是周期函数的导数，故一周期积分为零。反之若积分为零，$F(t)=\int_0^t a(s)\,\mathrm ds$ 满足 $F^\prime(t)=a(t)$ 且 $F(t+2\pi)=F(t)$，因而下降为圆周上的光滑原函数。故积分在上同调上诱导单射。取 $\mathrm d\theta/(2\pi)$ 即得积分一，从而满射。
