# 利用迹的相似不变性
`imp.gchar-cf` · 推出 · strong 边 · 根 `../`

`prop.trace-basic` 迹的线性、循环性与相似不变性 + `def.g-module` 群模 + `def.group-character` 群特征标 + `def.class-function` 类函数 → `prop.character-class-function` 特征标的共轭不变性

由群模的定义，$\rho(1)=I_V$，其对角线恰有 $\dim_F V$ 个一。又 $\rho(hgh^{-1})=\rho(h)\rho(g)\rho(h)^{-1}$，由迹的相似不变性，
$$\chi(hgh^{-1})=\operatorname{tr}\rho(g)=\chi(g).$$
所以按类函数的定义，特征标在每个共轭类上为常数。零维时迹是空和，仍成立。

> 任意群在域 $F$ 上的有限维表示 $V$ 的特征标 $\chi$ 是类函数，且 $\chi(1)=(\dim_F V)\cdot 1_F$。
