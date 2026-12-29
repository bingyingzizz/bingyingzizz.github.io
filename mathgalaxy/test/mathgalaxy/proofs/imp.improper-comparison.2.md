# 反常积分的定义 + Cauchy 准则 $\implies$ 比较判敛
`imp.improper-comparison` · 推出 · strong 边 · 根 `../`

`def.improper-integral` 反常积分 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.real-sup-approximation` 实数上确界的逼近判据 → `prop.improper-comparison` 反常积分的比较判敛

1. **Cauchy 准则的形式**：$\int_a^{+\infty} f$ 收敛当且仅当对每个 $\varepsilon > 0$ 存在 $R_0$，使 $R_0 < p < q$ 时 $\bigl| \int_p^{q} f \bigr| < \varepsilon$。由区间可加性，尾积分即 $R \mapsto I(R)$ 在两截点的值之差。若极限存在，令两值与极限相差各小于误差的一半即可。反之，取趋于正无穷的整数截点，所得数列满足 Cauchy 准则，

> 续见 proofs/imp.improper-comparison.3.md
