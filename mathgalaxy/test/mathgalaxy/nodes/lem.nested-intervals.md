# 闭区间套定理　`lem.nested-intervals`
闭区间套定理
layer 26 · 引理 · 实数完备性的等价刻画 · 数学分析
[在星图里打开](../#n=lem.nested-intervals)　·　[节点索引](../index.md)

设 $I_n = [a_n, b_n]$ 是一列**非空闭**区间，满足

- $I_1 \supseteq I_2 \supseteq \cdots$（嵌套），
- $b_n - a_n \to 0$（长度趋于零）。

则 $\bigcap_{n=1}^{\infty} I_n$ 恰含**一个**点。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.nested-intervals.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.nested-intervals.3.md)

refs: W. Rudin, Principles of Mathematical Analysis, 3rd ed., Theorem 2.38（交集非空，唯一性另由长度趋零推出）

## 说明
对非空有界闭区间套，即使长度不趋零，交集仍非空，因为左端点的上确界属于每个区间。长度趋零保证唯一性，例如恒取 $[0,1]$ 就不唯一。若去掉有界性，$[n,+\infty)$ 的交集为空。若去掉闭性，$(0,1/n)$ 的交集也为空。

引用：`lem.nested-intervals`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
