# 核（范畴论）　`def.kernel`
态射的核
layer 14 · 定义 · 加法与阿贝尔范畴 · 同调代数+范畴论
[在星图里打开](../#n=def.kernel)　·　[节点索引](../index.md)

一般概念 · [等化子 / 余等化子](./def.equalizer.md)
特例 · [群同态的核](./def.group-kernel.md) · [模同态的核](./def.module-kernel.md)
进一步的特例 · [线性映射的核](./def.kernel-image-vs.md)

在有零态射的范畴中，设 $u:M\to N$ 是态射。若 $u$ 与 $0_{M,N}$ 的等化子存在，就称这个等化子 $k:K\to M$ 为 $u$ 的**核**。也就是说，$uk=0$，且对每个满足 $ut=0$ 的态射 $t:T\to M$，存在唯一的态射 $a:T\to K$ 使 $ka=t$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.kernel.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (10 March 2025), Definition 1.3.8, p. 23, and Definition 5.1.5(1), p. 101（后者在加法范畴中表述，此处只用零态射的吸收律和相应的泛性质）

## 说明
常把 $K$ 记作 $\ker u$，核还包括指定的箭头 $k$。与余核的对照见 `def.kernel-cokernel`。

引用：`def.kernel`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
