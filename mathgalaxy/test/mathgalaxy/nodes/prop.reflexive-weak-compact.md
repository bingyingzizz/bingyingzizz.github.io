# 自反性与闭单位球的弱紧性　`prop.reflexive-weak-compact`
自反性与闭单位球的弱紧性
layer 34 · 命题 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=prop.reflexive-weak-compact)　·　[节点索引](../index.md)

设 $X$ 为 Banach 空间。$X$ 自反当且仅当闭单位球 $B_X$ 在弱拓扑 $\sigma(X,X^*)$ 下紧。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.james`](../nodes/thm.james.md) James 定理

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.reflexive-weak-compact.2.md)

refs: J. B. Conway, A Course in Functional Analysis, 2nd ed., Ch. V, Theorem 4.2(a), (d), p. 132；Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations, Theorem 3.17 (Kakutani), pp. 67–69

## 说明
正向用 `thm.banach-alaoglu` 处理二次对偶球，反向用 `thm.goldstine` 将典范像的闭性转化为满射性。这个等价关系称为 Kakutani 判据。

引用：`prop.reflexive-weak-compact`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
