# 旋转相位后比较实部
`imp.integral-abs-ineq` · 推出 · strong 边 · 根 `../`

`def.integrable` 可积 / L¹ + `def.integral-complex` 复函数的积分 + `prop.L1-vector-space` L¹ 是向量空间 → `prop.integral-abs-ineq` 积分绝对值不等式

$$\Bigl|\int f\,\mathrm{d}\mu\Bigr| = \int \alpha f\,\mathrm{d}\mu = \int \operatorname{Re}(\alpha f)\,\mathrm{d}\mu \le \int |\alpha f|\,\mathrm{d}\mu = \int|f|\,\mathrm{d}\mu,$$
中间那步用的是「$u \le v$ 逐点 $\implies \int u \le \int v$」（实值情形）以及 $\operatorname{Re}(z) \le |z|$。实积分的保序性来自线性性和非负函数的积分非负，对复积分的线性性则只需分别计算实部和虚部。∎
