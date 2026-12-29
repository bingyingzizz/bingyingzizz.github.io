# 局部光滑延拓、Leibniz 律与坐标微分
`imp.tangent-space-boundary-coordinates` · 推出 · strong 边 · 根 `../`

`def.tangent-space-with-boundary` 切空间（含边界点） + `def.boundary-manifold` 带边流形 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `thm.chain-rule-multi` 多元链式法则 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 → `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画

给定导子 $L$，由点处乘积律 $L(1)=2L(1)$，故常数的导子值为零。选取函数芽的一个光滑延拓 $F$ 到以 $a$ 为心的欧氏开球；由 `thm.ftc-riemann-part2`，在小球内有
$$F(y)=F(a)+\sum_{i=1}^n(y_i-a_i)G_i(y),\qquad G_i(y)=\int_0^1\partial_iF(a+t(y-a))\,dt.$$
由 `thm.differentiate-under-integral`，紧含于延拓球的较小闭球与积分区间的乘积上各阶导数连续，故各 $G_i$ 光滑，且 $G_i(a)=\partial_iF(a)$。把等式限制到图卡得到函数芽的等式。施加 Leibniz 律，$x^i(p)-a_i=0$，

> 续见 proofs/imp.tangent-space-boundary-coordinates.3.md
