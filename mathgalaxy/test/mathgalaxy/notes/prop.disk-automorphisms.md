# 单位圆盘的全纯自同构　`prop.disk-automorphisms`　·　说明
根 `../`

对任意 $a,b\in\mathbb D$，映射 $\varphi_{-b}\circ\varphi_a$ 把 $a$ 送到 $b$，所以这些自映射可以把圆盘内任一点移到另一点。

**构造与分类。** 第一条仅用模的恒等式和直接求逆，不需要 Schwarz 引理；`thm.schwarz-pick` 中移动两点及导数计算使用的就是这一条。第二条才用 `lem.schwarz` 的等号条件分类所有圆盘自同构。两部分在证明中分别给出。
