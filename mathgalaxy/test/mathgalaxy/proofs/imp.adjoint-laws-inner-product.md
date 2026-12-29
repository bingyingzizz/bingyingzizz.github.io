# 由内积恒等式逐项识别伴随算子
`imp.adjoint-laws-inner-product` · 推出 · strong 边 · 根 `../`

`prop.finite-adjoint` 有限维伴随的存在唯一性 + `def.operator-adjoint` 伴随算子 + `def.inner-product` 内积 → `prop.adjoint-laws` 伴随算子的运算律

由有限维伴随的存在唯一性，只须检验各式右边的线性映射满足伴随算子的定义。任取 $v\in V,w\in W,z\in U$。

**和与数乘。** 内积的第一变元线性，第二变元共轭线性，故
$$\begin{aligned}
\langle(T+S)v,w\rangle&=\langle v,T^{\ast}w\rangle+\langle v,S^{\ast}w\rangle=\langle v,(T^{\ast}+S^{\ast})w\rangle,\\
\langle(cT)v,w\rangle&=c\langle v,T^{\ast}w\rangle=\langle v,\bar c\,T^{\ast}w\rangle.
\end{aligned}$$

**两次取伴随。** 由共轭对称性，
$$\langle T^{\ast}w,v\rangle=\overline{\langle v,T^{\ast}w\rangle}=\overline{\langle Tv,w\rangle}=\langle w,Tv\rangle.$$

> 续见 proofs/imp.adjoint-laws-inner-product.2.md
