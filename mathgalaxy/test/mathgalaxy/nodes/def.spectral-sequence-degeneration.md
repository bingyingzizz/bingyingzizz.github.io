# 谱序列的退化　`def.spectral-sequence-degeneration`
谱序列的退化
layer 20 · 定义 · 过滤与谱序列 · 同调代数
[在星图里打开](../#n=def.spectral-sequence-degeneration)　·　[节点索引](../index.md)

若存在 $s\ge r_0$，使谱序列中所有 $r\ge s$ 的微分 $d_r$ 在每个位置都为零，就称谱序列在第 $s$ 页**退化**。

## 为什么成立（入边，证明在 proofs/）
- [`def.spectral-sequence`](../nodes/def.spectral-sequence.md) 谱序列：用到了定义 谱序列　[proofs/dep.q1516.spectral-sequence.def.spectral-sequence-degeneration.md](../proofs/dep.q1516.spectral-sequence.def.spectral-sequence-degeneration.md)

refs: Weibel, An Introduction to Homological Algebra, Ch. 5 §5.1–5.2；Le Stum, An introduction to condensed mathematics, §7.2

## 说明
逐页指定的同构给出 $E_s^{p,q}\cong E_\infty^{p,q}$。只知道 $d_s=0$ 还没有控制更高页微分。即使另有收敛数据，退化也不保证靶的过滤分裂，见 `prop.spectral-edge-maps`。

引用：`def.spectral-sequence-degeneration`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
