# 谱半径　`def.spectral-radius`
谱半径：特征值模长的最大值
layer 20 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.spectral-radius)　·　[节点索引](../index.md)

一般概念 · [Banach 代数谱半径](./def.banach-spectral-radius.md)

设 $n\ge1$，$A\in M_n(\mathbb C)$。矩阵 $A$ 的**谱半径**是其特征值的模的最大值
$$\rho(A)=\max\{|\lambda|:\det(\lambda I-A)=0\}.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.eigenvalue`](../nodes/def.eigenvalue.md) 特征值与特征向量：用到了定义 特征值与特征向量　[proofs/dep.ln-radius-eigen.md](../proofs/dep.ln-radius-eigen.md)

- …另有入边，续页见 [第 2 页](./def.spectral-radius.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.spectral-radius.3.md)

refs: Horn & Johnson, Matrix Analysis, 2nd ed., §5.6, Thm. 5.6.9, Lemma 5.6.10, Thm. 5.6.12 and Cor. 5.6.14, pp. 347–349

> 说明见 `notes/def.spectral-radius.md`

引用：`def.spectral-radius`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
