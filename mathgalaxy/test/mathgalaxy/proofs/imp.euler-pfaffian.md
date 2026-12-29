# 从外幂的体积元系数计算 Pfaffian
`imp.euler-pfaffian` · 推出 · strong 边 · 根 `../`

`prop.euler-class-properties` Euler 类的基本性质 + `prop.euler-top-chern` 复定向下的顶陈类 + `prop.chern-class-line-bundle` 线丛的陈类计算 + `thm.chern-weil` 陈–Weil 同态 + `thm.gauss-equation` Gauss 方程 + `thm.gauss-bonnet` Gauss–Bonnet 定理 + `thm.de-rham` de Rham 定理 → `prop.euler-pfaffian` Euler 类的 Pfaffian 公式

反对称矩阵 $A$ 的 Pfaffian 是 $(\sum_{i<j}A_{ij}e^i\wedge e^j)^m/m!$ 的体积元系数。换基使该系数乘行列式，故在特殊正交群下不变；对分块对角阵它是各偶阶块 Pfaffian 的乘积。由陈–Weil 定理，此形式闭，类对拉回自然且与度量联络选择无关。

> 续见 proofs/imp.euler-pfaffian.2.md
