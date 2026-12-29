# 两次收缩控制支撑，用二元覆盖分离闭集
`imp.pcpu-urysohn` · 推出 · strong 边 · 根 `../`

`lem.shrink` 收缩引理 + `lem.urysohn` Урысон 引理 + `def.partition-of-unity` 单位分解 + `ax.choice` 选择公理 + `def.locally-finite-family` 局部有限族 + `def.t1-space` T1 空间 + `def.normal-space` 正规空间 → `prop.normal-partition-unity` 正规性与单位分解

**由单位分解证明正规性。** 设 $A,B$ 是不交闭集。两个开集 $X\setminus A$ 和 $X\setminus B$ 构成局部有限开覆盖。取相应的单位分解 $f,g$。支撑条件给出 $f|_A=0$、$g|_B=0$，故 $f|_B=1$。于是 $\{f<1/2\}$ 与 $\{f>1/2\}$ 分别是 $A,B$ 的不交开邻域。结合 $T_1$ 假设，$X$ 正规。
