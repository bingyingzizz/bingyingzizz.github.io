# 用公共压缩常数控制解与初值的各阶导数
`imp.smooth-autonomous-ode` · 推出 · strong 边 · 根 `../`

`prop.continuous-map-space-metric` 紧源函数空间的一致距离 + `thm.banach-fixed-point` 压缩映射原理 + `thm.neumann-series` Neumann 级数 → `thm.smooth-autonomous-ode` 光滑自治方程的初值问题

零维时取常值解即可。设 $n>0$。以 $a_0$ 为心，在 $U$ 内取闭球 $\{x:\|x-a_0\|\le r\}$，其中 $r>0$，使 $F,DF$ 分别有界于 $M,L$。对同心半径减半的开球中的初值 $a$，统一取正数 $\varepsilon$ 满足 $\varepsilon M<r/2$、$\varepsilon L<1$。令 $I=[-\varepsilon,\varepsilon]$。由 `prop.continuous-map-space-metric`，连续曲线空间 $C(I,\mathbb R^n)$ 在一致范数下完备；取值于上述闭球的曲线组成非空闭子集，因而也完备。算子 $\Phi(a,z)(t)=a+\int_0^t F(z(s))\,ds$ 由前一估计映入自身，由后一估计为压缩。由 `thm.banach-fixed-point`，它有唯一不动点，对积分方程求导即得所求解，任一解在此期间也不能首次到达球面，因为位

> 续见 proofs/imp.smooth-autonomous-ode.2.md
