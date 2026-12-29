# Rayleigh 商　`def.rayleigh-quotient`
Rayleigh 商：用二次型读出特征值
layer 22 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.rayleigh-quotient)　·　[节点索引](../index.md)

特例 · [法曲率](./def.normal-curvature.md)
相关性质与结果 · [Rayleigh 商的取值与驻点](./prop.rayleigh-extrema.md)

设 $A$ 是 $n$ 阶 Hermite 矩阵。非零向量 $x\in\mathbb C^n$ 的 **Rayleigh 商**为
$$R_A(x)=\frac{x^{\dagger}Ax}{x^{\dagger}x}.$$
对实对称矩阵可取实向量，把共轭转置换成转置。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.rayleigh-quotient.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.rayleigh-quotient.3.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., §4.2, variational characterizations；N. J. Higham, Eigenvalue Inequalities for Hermitian Matrices (2021), Courant–Fischer theorem

## 说明
以非零标量乘 $x$，分子分母同乘该标量的模平方。因此只需看单位向量。此时 $R_A(x)=\langle Ax,x\rangle$，给出 $Ax$ 沿 $x$ 的投影系数。

引用：`def.rayleigh-quotient`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
