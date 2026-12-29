# 用振幅判据证明可积性，再估计积分误差
`imp.uniform-limit-integral` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `thm.riemann-criterion` 可积的振幅判据 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `prop.uniform-sup-criterion` 一致收敛与一致 Cauchy 的上确界判据 → `thm.uniform-limit-integral` 积分与极限交换

由 `prop.uniform-sup-criterion`，$\delta_n=\sup_{x\in[a,b]}|f_n(x)-f(x)|$ 趋于零。取 $m$ 使 $\delta_m<1$，由 `def.riemann-integrable` 知 $f_m$ 有界，故 $|f|\le |f_m|+1$ 也有界。

> 续见 proofs/imp.uniform-limit-integral.2.md
