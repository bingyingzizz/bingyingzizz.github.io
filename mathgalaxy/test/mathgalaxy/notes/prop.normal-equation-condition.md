# 法方程的谱条件数　`prop.normal-equation-condition`　·　说明
根 `../`

这个等式比较精确矩阵的条件数。形成法方程时，舍入甚至可能使算出的系数矩阵奇异。

例如取 $t=2^{-27}$，令
$$A=\begin{pmatrix}1&1\\t&0\\0&0\end{pmatrix},\qquad A^{\dagger}A=\begin{pmatrix}1+t^2&1\\1&1\end{pmatrix}.$$
两列线性无关，精确的 Gram 矩阵行列式为 $t^2>0$。用二进制双精度按最近值舍入，$1$ 的下一个较大浮点数是 $1+2^{-52}$，所以 $1+2^{-54}$ 舍入成 $1$。逐项计算后，两行完全相同。薄 QR 法可直接对上三角因子回代，见 `thm.least-squares`。
