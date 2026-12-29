# 黎曼梯度　`def.riemannian-gradient`
黎曼梯度（Riemannian gradient）
layer 31 · 定义 · 微分形式、积分与 de Rham · 微分几何
[在星图里打开](../#n=def.riemannian-gradient)　·　[节点索引](../index.md)

相关性质与结果 · [黎曼梯度的存在唯一性与光滑性](./prop.riemannian-gradient-well-defined.md)

设 $(M,g)$ 是可带边的黎曼流形，$f$ 是其上的光滑实函数。用黎曼度量把函数的微分表示成向量场，所得向量场称为 $f$ 的**黎曼梯度**，记作 $\nabla_g f$ 或 $\operatorname{grad}_g f$。具体地，它在每一点 $p$ 满足

$$g_p((\nabla_g f)_p,Y)=\mathrm df_p(Y)\qquad(Y\in T_pM).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.riemannian-gradient.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.riemannian-gradient.4.md)

refs: John M. Lee, Introduction to Smooth Manifolds, 2nd ed., Ch. 13, pp. 342–343

## 说明
微分给出沿各切向量的变化率。梯度取决于用来表示这个线性泛函的度量。欧氏开集取标准度量时，对光滑函数得到通常的梯度。

引用：`def.riemannian-gradient`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
