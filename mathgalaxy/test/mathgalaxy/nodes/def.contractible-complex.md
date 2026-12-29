# 可缩复形　`def.contractible-complex`
可缩复形与收缩同伦
layer 19 · 定义 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=def.contractible-complex)　·　[节点索引](../index.md)

一般概念 · [上链复形](./def.cochain-complex.md)

设 $K$ 是加法范畴中的上链复形。若存在一族态射 $h^n:K^n\to K^{n-1}$，使
$$h^{n+1}d^n+d^{n-1}h^n=1_{K^n}$$
对所有整数 $n$ 成立，即恒等映射 $1_K$ 与零映射同伦，则称 $K$ **可缩**，称 $h$ 为它的**收缩同伦**。链复形按重编号 $K^n=K_{-n}$ 作同样的定义，此时收缩同伦把次数升高一。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.contractible-complex.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.contractible-complex.3.md)

refs: C. A. Weibel, An Introduction to Homological Algebra, Exercise 1.4.3, p. 17（零伦恒等映射的复形）

> 说明见 `notes/def.contractible-complex.md`

引用：`def.contractible-complex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
