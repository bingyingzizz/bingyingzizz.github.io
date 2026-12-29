# 半范数　`def.seminorm`
实或复向量空间上的半范数
layer 20 · 定义 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=def.seminorm)　·　[节点索引](../index.md)

特例 · [范数](./def.norm.md)

设 $E$ 是实或复向量空间。若函数 $p:E\to[0,\infty)$ 对任意向量 $x,y$ 和标量 $\lambda$ 都满足
$p(\lambda x)=|\lambda|p(x),\qquad p(x+y)\le p(x)+p(y),$
就称 $p$ 为**半范数**。

## 为什么成立（入边，证明在 proofs/）
- [`def.vector-space`](../nodes/def.vector-space.md) 向量空间：用到了定义 向量空间　[proofs/dep.fa48-seminorm-vector-space.md](../proofs/dep.fa48-seminorm-vector-space.md)

- …另有入边，续页见 [第 2 页](./def.seminorm.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.seminorm.3.md)

refs: R. K. Srivastava, MA543: Functional Analysis, IIT Guwahati (2026-07-07), Definition 1.2 (PDF p. 12), https://www.iitg.ac.in/rksri/MA543%20Functinal%20Analysis%20lecture%20notes%202020.pdf

> 说明见 `notes/def.seminorm.md`

引用：`def.seminorm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
