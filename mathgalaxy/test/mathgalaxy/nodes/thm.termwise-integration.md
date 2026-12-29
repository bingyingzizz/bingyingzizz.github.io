# 逐项积分　`thm.termwise-integration`
非负函数级数可以逐项积分
layer 31 · 定理 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=thm.termwise-integration)　·　[节点索引](../index.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\{f_n\} \subseteq L^+$，则

$$\int \sum_{n=1}^{\infty} f_n = \sum_{n=1}^{\infty} \int f_n$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.termwise-L1`](../nodes/thm.termwise-L1.md) L¹ 的逐项积分
- ⇒ [`thm.product-measure-sections`](../nodes/thm.product-measure-sections.md) 乘积测度由截口给出
- ⇒ [`thm.tonelli`](../nodes/thm.tonelli.md) Tonelli 定理

- …另有出边，续页见 [第 4 页](./thm.termwise-integration.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.termwise-integration.2.md)

refs: Folland, Real Analysis, Theorem 2.15

## 说明
非负性使部分和递增。有符号项也可能逐项积分，例如正负部的积分总和分别有限时。控制收敛定理是另一种充分工具，并非交换所必需。

引用：`thm.termwise-integration`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
