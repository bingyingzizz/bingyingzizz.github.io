# 用开邻域的补控制闭包
`imp.normal-shrink` · 推出 · strong 边 · 根 `../`

`def.normal-space` 正规空间 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.normal-shrink` 正规空间的邻域收缩判据

设空间正规。取不交开集 $U,W$ 分别包含 $C$ 和 $X\setminus V$。由于闭集 $X\setminus W$ 含 $U$，有 $\overline U\subseteq X\setminus W\subseteq V$。反之，给定不交闭集 $C,D$，令 $V=X\setminus D$，由收缩条件取得 $U$。则 $U$ 和 $X\setminus\overline U$ 是分别包含 $C,D$ 的不交开集，结合 $T_1$ 即得正规性。
