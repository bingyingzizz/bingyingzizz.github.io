# 分离点与邻域的补集
`imp.t3-shrink` · 推出 · strong 边 · 根 `../`

`def.t3-space` T3 空间 + `def.regular-space` 正则空间 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.t3-shrink` T₃ 的邻域收缩判据

**由 $T_3$ 得到收缩。** 设 $W$ 是 $x$ 的开邻域。闭集 $X\setminus W$ 不含 $x$，由 $T_3$ 可取不交开集 $U,V$，使 $x\in U$ 且 $X\setminus W\subseteq V$。于是闭集 $X\setminus V$ 包含 $U$ 且含于 $W$。闭包是包含 $U$ 的最小闭集，故 $\overline U\subseteq X\setminus V\subseteq W$。

**由收缩得到 $T_3$。** 给定闭集 $F$ 和 $x\notin F$，$W=X\setminus F$ 是 $x$ 的开邻域。取开集 $U$ 使 $x\in U\subseteq\overline U\subseteq W$，再令 $V=X\setminus\overline U$。则 $U,V$ 是不交开集，且 $F=X\setminus W\subseteq V$。

两个方向都没有用到单点闭。正则空间按定义就是同时满足 $T_3$ 和 $T_1$ 的空间，把其中的 $T_3$ 换成收缩性质即得最后的判据。
