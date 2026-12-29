# Cauchy 列　`def.cauchy-sequence`
Cauchy 列
layer 19 · 定义 · 实数与极限 · 数学分析
[在星图里打开](../#n=def.cauchy-sequence)　·　[节点索引](../index.md)

实数列 $\{x_n\}$ 是 **Cauchy 列**，当且仅当

$$\forall \varepsilon > 0,\ \exists N,\ \forall m, n \ge N :\ |x_m - x_n| < \varepsilon$$

即：只要取得足够靠后，**任意两项**都互相接近。

## 为什么成立（入边，证明在 proofs/）
- [`def.real`](../nodes/def.real.md) 实数系 ℝ：用到了定义 实数系 ℝ　[proofs/def-link.real-cauchy-sequence.md](../proofs/def-link.real-cauchy-sequence.md)
- [`def.sequence-limit`](../nodes/def.sequence-limit.md) 数列极限：dep.seqlimit-cauchyseq　[proofs/dep.seqlimit-cauchyseq.md](../proofs/dep.seqlimit-cauchyseq.md)

- …另有入边，续页见 [第 2 页](./def.cauchy-sequence.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.cauchy-sequence.3.md)

refs: J. Lebl, Basic Analysis I, v6.3, 2.4.1

> 说明见 `notes/def.cauchy-sequence.md`

引用：`def.cauchy-sequence`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
