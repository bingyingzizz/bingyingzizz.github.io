# Lipschitz 映射　`def.lipschitz`
Lipschitz 映射与 Lipschitz 常数
layer 20 · 定义 · 度量空间 · 拓扑学+数学分析
[在星图里打开](../#n=def.lipschitz)　·　[节点索引](../index.md)

一般概念 · [一致连续](./def.uniform-continuity.md)
特例 · [压缩映射](./def.contraction.md)

设 $(X,d_X)$、$(Y,d_Y)$ 为度量空间。映射 $f:X\to Y$ 称为 **Lipschitz 映射**，若存在有限的常数 $L\ge0$，使
$$d_Y(f(x),f(y))\le Ld_X(x,y)\qquad(x,y\in X).$$
这样的 $L$ 称为 Lipschitz 常数。最小的 Lipschitz 常数是
$$\operatorname{Lip}(f)=\sup_{x\ne y}\frac{d_Y(f(x),f(y))}{d_X(x,y)};$$
若 $X$ 至多一点，则约定其值为零。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.lipschitz.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.lipschitz.3.md)

refs: P. Bright, MIT 18.S190 Introduction to Metric Spaces, Lecture 5 (2023-01-24), Definition 1, p. 1, https://ocw.mit.edu/courses/18-s190-introduction-to-metric-spaces-january-iap-2023/mit18_s190iap23_lec5.pdf

> 说明见 `notes/def.lipschitz.md`

引用：`def.lipschitz`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
