# 重排不变性　`thm.rearrangement`
绝对收敛级数任意重排后和不变
layer 31 · 定理 · 数项级数的敛散性 · 数学分析
[在星图里打开](../#n=thm.rearrangement)　·　[节点索引](../index.md)

设 $(a_n)$ 为实数列或复数列，$\sum a_n$ **绝对收敛**，$\sigma : \mathbb{Z}_{>0} \to \mathbb{Z}_{>0}$ 为任意双射。则 $\sum a_{\sigma(n)}$ 也绝对收敛，且

$$\sum_{n=1}^{\infty} a_{\sigma(n)} = \sum_{n=1}^{\infty} a_n$$

## 它能推出什么 / 谁在用它
- ⇒ [`prop.ell2-hilbert`](../nodes/prop.ell2-hilbert.md) 平方可和族的可数支撑与完备性

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.rearrangement.2.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 3

## 说明
任意重排最终都包含原级数的任一有限前缀，余下项对部分和的影响由绝对值级数的尾和控制。

引用：`thm.rearrangement`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
