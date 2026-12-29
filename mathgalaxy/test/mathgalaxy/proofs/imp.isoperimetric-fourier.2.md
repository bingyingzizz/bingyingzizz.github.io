# 对坐标函数用 Parseval 等式
`imp.isoperimetric-fourier` · 推出 · strong 边 · 根 `../`

`prop.integration-by-parts` 分部积分 + `cor.fourier-parseval-riemann` Riemann 可积函数的 Parseval 等式 + `def.derivative` 导数 + `lem.planar-divergence-c1` 正则连续可导边界的平面散度公式 + `prop.unit-speed-parametrization` 单位速参数的存在与唯一性 → `thm.isoperimetric-fourier` 等周不等式的 Fourier 形式

若取等号，则 $|n|\ge2$ 的系数全为零，且 $|a_1|=|b_1|$。因实值函数的相反频率系数互为共轭，由平方和为一可知这两个模都等于 $1/2$。由 Parseval 等式，减去常数及正负一次项后余函数的平方积分为零，连续性使它处处为零。于是 $x=a_0+\cos(s+u)$，$y=b_0+\cos(s+v)$。弧长条件化为 $\cos(2s+2u)+\cos(2s+2v)=0$，故 $v-u\equiv\pm\pi/2$（模整周），曲线匀速绕行单位圆一周。反之，对这样的圆，平移给积分增加的项由周期性为零，去掉圆心后被积函数恒为正一或负一，故取等。

> 续见 proofs/imp.isoperimetric-fourier.3.md
