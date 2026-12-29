# 辛基　`def.symplectic-basis`
辛基：让辛形式变成标准形的那组基
layer 13 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.symplectic-basis)　·　[节点索引](../index.md)

设 $(V,\omega)$ 是辛空间。若有序基 $e_1,\ldots,e_n,f_1,\ldots,f_n$ 满足
$$\omega(e_i,e_j)=\omega(f_i,f_j)=0,\qquad\omega(e_i,f_j)=\delta_{ij},$$
就称它为**辛基**。相应的标准矩阵记为
$$J_0=\begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix}.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.symplectic-form`](../nodes/def.symplectic-form.md) 辛形式：用到了定义 辛形式　[proofs/dep.sb-sympl.md](../proofs/dep.sb-sympl.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.symplectic-basis.3.md)

refs: K. Conrad, Bilinear Forms, §5, Theorem 5.4 and Corollary 5.5

- …另有入边，续页见 [第 2 页](./def.symplectic-basis.2.md)

## 说明
基向量按两组排列。若改为逐对排列，矩阵就由相应的二阶块沿对角线排成。

引用：`def.symplectic-basis`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
