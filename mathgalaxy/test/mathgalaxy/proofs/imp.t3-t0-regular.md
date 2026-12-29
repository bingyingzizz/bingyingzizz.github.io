# 用只含一点的开集造出不含该点的闭集
`imp.t3-t0-regular` · 推出 · strong 边 · 根 `../`

`def.t3-space` T3 空间 + `def.t0-space` T0 空间 + `def.t1-space` T1 空间 + `def.hausdorff` Hausdorff 空间 + `def.regular-space` 正则空间 → `prop.t3-t0-regular` T₃ 空间中 T₀ 与 T₁ 等价

**由 $T_0$ 得到 Hausdorff 性。** 设 $x\ne y$。由 $T_0$，有开集 $W$ 恰含其中一点，必要时交换记号，设 $x\in W$ 而 $y\notin W$。闭集 $F=X\setminus W$ 含 $y$ 而不含 $x$。由 $T_3$ 可取不交开集 $U,V$，使 $x\in U$ 且 $F\subseteq V$，于是 $y\in V$。故 $X$ 是 Hausdorff 空间。

**其余两步。** 若 $X$ 是 Hausdorff 空间，则对每个 $y$，$X\setminus\{y\}$ 的每一点都有不含 $y$ 的开邻域，故 $\{y\}$ 闭，$X$ 满足 $T_1$。若 $X$ 满足 $T_1$ 且 $x\ne y$，则开集 $X\setminus\{y\}$ 含 $x$ 而不含 $y$，故 $X$ 满足 $T_0$。

三个条件因此等价。正则空间就是满足 $T_1$ 的 $T_3$ 空间，把 $T_1$ 换成 $T_0$ 得到同一类空间。
