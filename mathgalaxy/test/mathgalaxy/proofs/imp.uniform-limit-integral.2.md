# 用振幅判据证明可积性，再估计积分误差
`imp.uniform-limit-integral` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `thm.riemann-criterion` 可积的振幅判据 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `prop.uniform-sup-criterion` 一致收敛与一致 Cauchy 的上确界判据 → `thm.uniform-limit-integral` 积分与极限交换

**可积性。** 给定 $\varepsilon>0$，先取 $n$ 使 $2(b-a)\delta_n<\varepsilon/2$。由 `thm.riemann-criterion`，可取分割 $P$ 使 $\sum_{I\in P}\omega_I(f_n)|I|<\varepsilon/2$，其中 $I$ 遍历分割的小区间。对 $x,y\in I$ 有
$$f(x)-f(y)\le f_n(x)-f_n(y)+2\delta_n.$$
对 $x,y$ 取上确界，再按区间长度加权求和，得
$$\sum_{I\in P}\omega_I(f)|I|\le\sum_{I\in P}\omega_I(f_n)|I|+2(b-a)\delta_n<\varepsilon.$$
再用振幅判据即知 $f$ 可积。

> 续见 proofs/imp.uniform-limit-integral.3.md
