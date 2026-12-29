# 补上闭集的补集，或沿连续映射拉回覆盖
`imp.compact-basic-operations` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.continuous-map` 连续映射 → `prop.compact-basic-operations` 紧性的基本操作

**闭子空间。** 设 $F$ 在紧空间 $X$ 中闭。将 $F$ 的任一开覆盖写成 $F\cap U_i$，其中 $U_i$ 在 $X$ 中开。给这些 $U_i$ 添上 $X\setminus F$ 就覆盖了 $X$。由紧性选出有限子覆盖，去掉可能选中的 $X\setminus F$，再与 $F$ 取交，便得到原覆盖的有限子覆盖。

**连续像。** 设 $f:X\to Y$ 是连续映射。把 $f(X)$ 的开覆盖写成 $f(X)\cap V_i$，其中 $V_i$ 在 $Y$ 中开。原像 $f^{-1}(V_i)$ 是开集并覆盖 $X$。取有限子覆盖，则每个 $f(x)$ 都落在对应的某个 $V_i$ 中，故对应的有限多个相对开集覆盖 $f(X)$。
