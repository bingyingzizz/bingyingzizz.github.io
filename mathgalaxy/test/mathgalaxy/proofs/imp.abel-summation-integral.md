# 离散 Abel 恒等式与区间 Newton–Leibniz 公式
`imp.abel-summation-integral` · 推出 · strong 边 · 根 `../`

`lem.abel-summation` Abel 求和（分部求和） + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integral-linear` 积分的线性与区间可加 → `lem.abel-summation-integral` Abel 分部求和的积分形式

若 $N=0$，则两端均为零。若 $N\ge1$，记 $A_j=\sum_{k=1}^j c_k$，取 $t_{N+1}=b$。在 $(t_j,t_{j+1})$ 上，$A(t)=A_j$；首段 $(a,t_1)$ 上 $A(t)=0$。由 `thm.ftc-riemann-part2` 与积分的区间可加性（`prop.integral-linear`）（复值时分别用实部、虚部），
$$\int_a^b A(t)f'(t)\,\mathrm dt=\sum_{j=1}^{N}A_j\bigl(f(t_{j+1})-f(t_j)\bigr).$$
在 `lem.abel-summation` 中取权重 $b_j=f(t_j)$，得
$$\sum_{j=1}^{N}c_j f(t_j)=A_N f(t_N)-\sum_{j=1}^{N-1}A_j\bigl(f(t_{j+1})-f(t_j)\bigr).$$
把最后区间的积分 $A_N(f(b)-f(t_N))$ 加入右侧求和，并改首项为 $A_N f(b)=A(b)f(b)$，即得结论。若最后区间退化为一点，其积分为零。
