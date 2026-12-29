# 上链复形　`def.cochain-complex`
复形
layer 16 · 定义 · 复形与导出三角 · 同调代数
[在星图里打开](../#n=def.cochain-complex)　·　[节点索引](../index.md)

> 主题与特例见 [第 2 页](./def.cochain-complex.2.md)

设 $\mathcal{C}$ 是加法范畴。**（上）链复形**是 $\mathcal{C}$ 中的（长）序列（见 `def.sequence-of-morphisms`）$K$，且满足 $d^{n} \circ d^{n-1} = 0$ 对每个 $n$ 成立；$d$ 叫**微分**。
同一复形可改用链指标 $K_n=K^{-n}$、$d_n=d^{-n}:K_n\to K_{n-1}$。这是重编号，不改变态射的方向。

## 它能推出什么 / 谁在用它
- 被 [`thm.long-exact`](../nodes/thm.long-exact.md) 长正合列 用

- …另有出边，续页见 [第 5 页](./def.cochain-complex.5.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 3 页](./def.cochain-complex.3.md)

refs: Weibel, An Introduction to Homological Algebra, Ch. 1 §1.1；Le Stum, An introduction to condensed mathematics, §7.1

> 说明见 `notes/def.cochain-complex.md`

引用：`def.cochain-complex`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
