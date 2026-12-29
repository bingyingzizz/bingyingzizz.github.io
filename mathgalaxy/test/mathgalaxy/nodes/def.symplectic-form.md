# 辛形式　`def.symplectic-form`
辛形式：非退化交错双线性型
layer 12 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.symplectic-form)　·　[节点索引](../index.md)

设 $V$ 是域 $K$ 上的有限维向量空间。若双线性型 $\omega:V\times V\to K$ 交错且非退化，称它为**辛形式**，称 $(V,\omega)$ 为**辛向量空间**。

## 它能推出什么 / 谁在用它
- 被 [`def.symplectic-basis`](../nodes/def.symplectic-basis.md) 辛基 用

- …另有出边，续页见 [第 3 页](./def.symplectic-form.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.symplectic-form.2.md)

refs: K. Conrad, Bilinear Forms, §5, Theorem 5.4 and Corollary 5.5

## 说明
实平面上的 $\omega(x,y)=x_1y_2-x_2y_1$ 给出有向面积。每个向量与自身的配对都为零，但每个非零向量都能找到与它配对非零的向量。特征为二时仍要求 $\omega(x,x)=0$，参见 `prop.alternating-sign`。

引用：`def.symplectic-form`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
