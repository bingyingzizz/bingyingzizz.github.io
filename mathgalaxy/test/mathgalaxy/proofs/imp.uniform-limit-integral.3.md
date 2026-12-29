# 用振幅判据证明可积性，再估计积分误差
`imp.uniform-limit-integral` · 推出 · strong 边 · 根 `../`

`def.riemann-integrable` Riemann 可积 + `thm.riemann-criterion` 可积的振幅判据 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `prop.uniform-sup-criterion` 一致收敛与一致 Cauchy 的上确界判据 → `thm.uniform-limit-integral` 积分与极限交换

**积分误差。** 对每个 $n$，由 `prop.integral-linear` 知 $f_n-f$ 可积。应用 `prop.integral-order` 的基本估计得
$$\left|\int_a^b f_n-\int_a^b f\right|=\left|\int_a^b(f_n-f)\right|\le (b-a)\delta_n\longrightarrow0.$$

> 同一个一致误差界在比较振幅时使用两次，在估计积分之差时使用一次。
