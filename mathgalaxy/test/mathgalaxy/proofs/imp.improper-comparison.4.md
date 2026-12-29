# 反常积分的定义 + Cauchy 准则 $\implies$ 比较判敛
`imp.improper-comparison` · 推出 · strong 边 · 根 `../`

`def.improper-integral` 反常积分 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.real-sup-approximation` 实数上确界的逼近判据 → `prop.improper-comparison` 反常积分的比较判敛

$\bigl| \int_p^q f \bigr| \le \int_p^q |f|$，右端由第 1 步可以任意小，故 $\int f$ 收敛。
3. **比较**：设 $|f| \le g$ 近端成立。若 $\int g$ 收敛，则由第 1 步，$\int_p^q |f| \le \int_p^q g$ 也可以任意小，故 $\int |f|$ 收敛，再由第 2 步得 $\int f$ 收敛。
4. **非负情形的单调性**：$f \ge 0$ 时 $R \mapsto \int_a^R f$ 单调递增，故收敛当且仅当它

> 续见 proofs/imp.improper-comparison.5.md
