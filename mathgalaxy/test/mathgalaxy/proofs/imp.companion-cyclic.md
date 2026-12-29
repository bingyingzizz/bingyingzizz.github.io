# 从最后一列读出唯一的首一关系
`imp.companion-cyclic` · 推出 · strong 边 · 根 `../`

`prop.polynomial-quotient-basis` 多项式商环的余式基 + `def.companion-matrix` 友矩阵 + `thm.minimal-poly-divisor` 极小多项式整除特征多项式 + `prop.char-poly-basic` 特征多项式的系数与根 → `prop.companion-cyclic` 友矩阵的循环向量与两个多项式

由带余除法得到的多项式商环的余式基定理，所列陪集构成一组基。乘 $x$ 把前 $m-1$ 个基向量分别送到下一个，最后一个被送到 $x^m=-\sum_{j=0}^{m-1}a_jx^j$ 的陪集。由友矩阵的定义，这正给出它的各列。于是 $1$ 对应的 $e_1$ 生成整个空间。

多项式 $f$ 作用在此空间上就是乘 $f$ 的陪集。它给出零算子当且仅当它把 $1$ 送到零，亦即 $d\mid f$。因此极小多项式为 $d$。极小多项式整除特征多项式，又由特征多项式的系数公式知它是 $m$ 次首一多项式，与 $d$ 次数和首项相同，故相等。
