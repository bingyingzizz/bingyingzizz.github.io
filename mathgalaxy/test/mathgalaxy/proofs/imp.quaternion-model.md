# 在二次商代数上构造两个矩阵
`imp.quaternion-model` · 推出 · strong 边 · 根 `../`

`def.quaternion-algebra` 广义四元数代数 + `prop.polynomial-quotient-basis` 多项式商环的余式基 → `prop.quaternion-model` 四元数代数的构造与唯一性

取 $K=F[X]/(X^2-a)$，令 $t$ 为 $X$ 的剩余类。由多项式商环的余式基，$1,t$ 是 $K$ 的一组 $F$-基，无须假设 $a$ 非平方。在 $M_2(K)$ 中取
$$I=\begin{pmatrix}t&0\\0&-t\end{pmatrix},\qquad J=\begin{pmatrix}0&b\\1&0\end{pmatrix}.$$
逐项相乘得 $I^2=a1_2,\ J^2=b1_2,\ JI=-IJ$。故任意乘积可化为 $1_2,I,J,IJ$ 的线性组合，它们在 $F$ 上张成含幺结合子代数。

> 续见 proofs/imp.quaternion-model.2.md
