# 以非负函数的和比较积分
`imp.integrability-criteria` · 推出 · strong 边 · 根 `../`

`def.integrable` 可积 / L¹ + `def.integral-real` 扩充实值函数的积分 + `prop.nonnegative-integral-linearity` 非负积分的可加性与齐次性 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 → `prop.integrability-criteria` 正负部与实虚部的可积性判据

实值时由 $|f|=f^++f^-$ 和非负积分的可加性得第一条。复值时有
$$\max(|\operatorname{Re}f|,|\operatorname{Im}f|)\le |f|\le|\operatorname{Re}f|+|\operatorname{Im}f|.$$
两边分别用积分的单调性与可加性即得两向蕴含。最后若 $|f|\le |g|$ 几乎处处且 $g$ 可积，则 $\int|f|\le\int|g|<\infty$。
