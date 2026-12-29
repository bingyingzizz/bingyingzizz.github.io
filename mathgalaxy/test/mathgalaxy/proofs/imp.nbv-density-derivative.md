# 用左右半开区间的质量比识别导数
`imp.nbv-density-derivative` · 推出 · strong 边 · 根 `../`

`thm.rn-complex` 复测度的 Radon–Nikodym + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `prop.total-variation-basics` 全变差的基本性质 + `thm.rn-pointwise` Radon–Nikodym 导数的点态公式 + `thm.borel-measure-nbv` 测度与规范有界变差函数的一一对应 + `prop.integral-gives-ac` 积分给出绝对连续测度 → `prop.nbv-derivative` 规范有界变差函数的导数与测度的关系

由 `thm.rn-complex` 得 $\mu_F=\lambda+f\,m$，其中 $\lambda\perp m$，绝对连续部分有限，故 $f\in L^1(m)$。由 `prop.total-variation-basics`，复测度的全变差是有限正测度。实线上的有限正 Borel 测度正则，故原复测度正则。取 $h>0$，左右差商分别为 $\mu_F((x-h,x])/h$ 与 $\mu_F((x,x+h])/h$。令 $r=2h$，两族区间都含于 $B(x,r)$，长度为该球长度的四分之一，均为可缩族。由测度微分定理，两者几乎处处同趋于 $f(x)$，故 $F'=f$ 几乎

> 续见 proofs/imp.nbv-density-derivative.2.md
