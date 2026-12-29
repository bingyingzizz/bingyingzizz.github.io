# 辛矩阵与辛群　`def.symplectic-matrix`
辛矩阵与辛群 $\mathrm{Sp}(2n)$
layer 14 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.symplectic-matrix)　·　[节点索引](../index.md)

相关性质与结果 · [辛矩阵的行列式为一](./prop.symplectic-determinant.md) · [辛矩阵与辛基的变换](./prop.symplectic-group.md)

令 $J_0$ 为标准辛基下的配对矩阵。在 $K^{2n}$ 上取标准辛形式 $\omega(x,y)=x^{\mathsf T}J_0y$。满足
$$A^{\mathsf T}J_0A=J_0$$
的 $2n$ 阶矩阵称为**辛矩阵**。全体这样的矩阵记为 $\mathrm{Sp}(2n,K)$，称为**辛群**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.symplectic-matrix.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.symplectic-matrix.3.md)

refs: K. Conrad, Bilinear Forms, §5, symplectic bases and Theorem 5.9

## 说明
这里 $A^{\mathsf T}$ 表示转置，群的下标采用底域上的维数。保持配对与可逆性见 `prop.symplectic-group`，行列式见 `prop.symplectic-determinant`。

引用：`def.symplectic-matrix`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
