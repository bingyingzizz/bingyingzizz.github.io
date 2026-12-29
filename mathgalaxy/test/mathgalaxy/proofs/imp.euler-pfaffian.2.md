# 从外幂的体积元系数计算 Pfaffian
`imp.euler-pfaffian` · 推出 · strong 边 · 根 `../`

`prop.euler-class-properties` Euler 类的基本性质 + `prop.euler-top-chern` 复定向下的顶陈类 + `prop.chern-class-line-bundle` 线丛的陈类计算 + `thm.chern-weil` 陈–Weil 同态 + `thm.gauss-equation` Gauss 方程 + `thm.gauss-bonnet` Gauss–Bonnet 定理 + `thm.de-rham` de Rham 定理 → `prop.euler-pfaffian` Euler 类的 Pfaffian 公式

引用实分裂原理（Madsen–Tornehave 定理 19.7），可在实上同调拉回单射的空间上将丛分解为定向二平面丛的直和。逐项对先前各项取正交投影的补，得到与原分解保向同构的正交分解，故可选直和联络。二平面上令正向正交基的第二向量为第一向量乘 $i$，则曲率矩阵 $\left(\begin{smallmatrix}0&a\\-a&0\end{smallmatrix}\right)$ 对应复曲率 $-ia$。由复线丛公式，第一陈类的实系数像是 $[a/(2\pi)]$，也就是该平面的 Euler 类。由 `prop.euler-class-properties` 的直和公式和分块乘法，拉回后的两类相等，故

> 续见 proofs/imp.euler-pfaffian.3.md
