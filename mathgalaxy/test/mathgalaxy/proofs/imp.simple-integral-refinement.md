# 共同细分与非负测度的有限线性组合
`imp.simple-integral-refinement` · 推出 · strong 边 · 根 `../`

`def.integral-simple` 简单函数的积分 + `def.measure` 测度 → `prop.simple-integral-props` 简单函数积分的性质

每份不交表示先在未覆盖部分补上零系数，再将两份表示的各块两两相交。若表示同一函数，则每个非空交块上的常数相等。由测度有限可加性，细分不改变积分。每个分块上函数为非负常数，故乘正常数、相加及比较大小都可逐块计算，再求和即得前三条。若 $\varphi=\sum_j a_j\chi_{E_j}$ 为不交表示，则 $A\mapsto\int_A\varphi=\sum_j a_j\mu(A\cap E_j)$ 是有限个测度的非负线性组合，因而是测度，其中 $0\cdot\infty=0$。
