# 余核（范畴论）　`def.cokernel`
态射的余核
layer 14 · 定义 · 加法与阿贝尔范畴 · 同调代数+范畴论
[在星图里打开](../#n=def.cokernel)　·　[节点索引](../index.md)

一般概念 · [余等化子](./def.coequalizer.md)
特例 · [商模](./def.quotient-module.md) · [商表示](./def.quotient-representation.md)
进一步的特例 · [商空间](./def.quotient-vs.md) · [对称平方表示](./def.symmetric-power-representation.md) · [外平方表示](./def.exterior-power-representation.md)

在有零态射的范畴中，设 $u:M\to N$ 是态射。若 $u$ 与 $0_{M,N}$ 的余等化子存在，就称这个余等化子 $q:N\to Q$ 为 $u$ 的**余核**。也就是说，$qu=0$，且对每个满足 $vu=0$ 的态射 $v:N\to V$，存在唯一的态射 $b:Q\to V$ 使 $bq=v$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.cokernel.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (10 March 2025), Definition 1.3.8, p. 23, and Definition 5.1.5(1), p. 101（后者在加法范畴中表述，此处只用零态射的吸收律和相应的泛性质）

> 说明见 `notes/def.cokernel.md`

引用：`def.cokernel`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
