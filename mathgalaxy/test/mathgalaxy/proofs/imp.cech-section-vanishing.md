# 用截面构造收缩同伦
`imp.cech-section-vanishing` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.abelian-sheaf` 阿贝尔层 → `prop.cech-section-vanishing` 带截面的覆盖上 Čech 零调

按 `def.cech-complex` 记 $X_{-1}=X$，$C^n=M(X_n)$。令 $t_n:X_{n-1}\to X_n$ 在首位插入各坐标在 $X$ 中的公共像经截面 $s$ 提升所得的点，$t_0=s$。对忘掉第 $i$ 个坐标的面映射，从零编号，有 $d_0t_{n+1}=1$，$d_it_{n+1}=t_nd_{i-1}$ 对 $i>0$ 成立。令 $h^n=t_n^*:C^n\to C^{n-1}$，由 `def.abelian-sheaf`，各拉回都是群同态，可取 $\delta^n=\sum_{i=0}^{n+1}(-1)^id_i^*$。代入上述恒等式，首项给恒等，其余项逐项抵消，得 $h^{n+1}\delta^n+\delta^{n-1}h^n=1$ 对 $n\ge0$ 成立。增广处 $h^0p^*=1$，故整个增广复形可缩。
