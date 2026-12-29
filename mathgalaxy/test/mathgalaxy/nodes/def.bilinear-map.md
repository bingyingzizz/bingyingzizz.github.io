# 双线性映射　`def.bilinear-map`
双线性映射（模与向量空间）
layer 10 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.bilinear-map)　·　[节点索引](../index.md)

一般概念 · [多线性映射](./def.multilinear-map.md)
特例 · [双线性型](./def.bilinear-form.md)

设 $R$ 为交换含幺环，$M,N,P$ 为 $R$-模。映射 $B:M\times N\to P$ 称为**双线性映射**，当且仅当固定任一变元后，对另一变元是 $R$-线性的，即
$B(ax+bx',y)=aB(x,y)+bB(x',y),\qquad B(x,ay+by')=aB(x,y)+bB(x,y')$
对任意 $a,b\in R$、$x,x'\in M$、$y,y'\in N$ 成立。它是一般多线性映射取 $n=2$ 的情形。全体此类映射按逐点运算构成 $R$-模 $\operatorname{Bil}_R(M,N;P)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.bilinear-map.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.bilinear-map.3.md)

refs: The Stacks Project, Commutative Algebra, Tags 00CW, 00CX（交换环模的双线性映射与张量积）

> 说明见 `notes/def.bilinear-map.md`

引用：`def.bilinear-map`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
