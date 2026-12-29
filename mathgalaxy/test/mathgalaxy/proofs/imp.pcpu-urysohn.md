# 两次收缩控制支撑，用二元覆盖分离闭集
`imp.pcpu-urysohn` · 推出 · strong 边 · 根 `../`

`lem.shrink` 收缩引理 + `lem.urysohn` Урысон 引理 + `def.partition-of-unity` 单位分解 + `ax.choice` 选择公理 + `def.locally-finite-family` 局部有限族 + `def.t1-space` T1 空间 + `def.normal-space` 正规空间 → `prop.normal-partition-unity` 正规性与单位分解

**由正规性构造单位分解。** 设 $(V_i)$ 是局部有限开覆盖。在正规空间上先后两次应用 `lem.shrink` 得到同指标的开覆盖 $(W_i),(O_i)$，使
$$\overline{O_i}\subseteq W_i\subseteq\overline{W_i}\subseteq V_i.$$
对每个指标应用 `lem.urysohn`，再由 `ax.choice` 同时选取连续函数 $g_i:X\to[0,1]$，在 $\overline{O_i}$ 上等于一，在 $X\setminus W_i$ 上等于零。于是 $\operatorname{supp}g_i\subseteq\overline{W_i}\subseteq V_i$。原覆盖局部有限，且各 $g_i$ 的支撑含于对应成员，故 $s=\sum_i g_i$ 在每点附近是有限和，从而连续。又因 $(O_i)$ 覆盖 $X$，有 $s\ge1$。令 $\rho_i=g_i/s$。因 $s>0$

> 续见 proofs/imp.pcpu-urysohn.2.md
