# Markov 不等式 $\implies L^{1}$ 收敛蕴含依测度收敛
`imp.L1-measure` · 推出 · strong 边 · 根 `../`

`def.convergence-modes` L¹ 收敛 + `def.convergence-in-measure` 依测度收敛 + `prop.markov-integral` Markov 不等式 + `def.lp-norm` L^p 空间与（拟）范数 → `prop.L1-implies-measure` L¹ 收敛 ⟹ 依测度收敛

应用 `prop.markov-integral`。
取 $g = |f_n - f|$。给定 $\delta > 0$，

$$\mu(\{|f_n - f| > \delta\}) \le (1/\delta)\cdot\int |f_n - f| d\mu \to 0$$

（最后一步正是 $L^{1}$ 收敛的定义。）再对任意 $\varepsilon > 0$ 取 $n$ 足够大即可。∎
