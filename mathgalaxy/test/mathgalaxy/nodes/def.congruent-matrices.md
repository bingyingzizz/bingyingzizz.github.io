# 合同矩阵　`def.congruent-matrices`
合同：双线性型在换基下的等价
layer 21 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.congruent-matrices)　·　[节点索引](../index.md)

一般概念 · [相抵矩阵（等价矩阵）](./def.equivalent-matrices.md)

设 $A,B\in M_n(K)$。若存在可逆矩阵 $P$ 使
$$B=P^{\mathsf T}AP,$$
则称 $A$ 与 $B$ **合同**。这里 $P^{\mathsf T}$ 表示转置，即使在复数域上也不取共轭。

## 为什么成立（入边，证明在 proofs/）
- [`def.conjugate-transpose`](../nodes/def.conjugate-transpose.md) 共轭转置：用到了定义 共轭转置　[proofs/dep.ml14-conjugate-transpose-to-congruent-matrices.md](../proofs/dep.ml14-conjugate-transpose-to-congruent-matrices.md)

- …另有入边，续页见 [第 2 页](./def.congruent-matrices.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.congruent-matrices.3.md)

refs: K. Conrad, Bilinear Forms, Theorems 2.8 and 2.11

> 说明见 `notes/def.congruent-matrices.md`

引用：`def.congruent-matrices`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
