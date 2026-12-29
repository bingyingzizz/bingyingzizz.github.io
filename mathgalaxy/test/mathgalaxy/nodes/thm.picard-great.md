# Picard 大定理　`thm.picard-great`
Picard 大定理：本性奇点附近至多漏掉一个值
layer 49 · 定理 · 解析延拓与整函数 · 复变函数
[在星图里打开](../#n=thm.picard-great)　·　[节点索引](../index.md)

设 $f$ 在 $0<|z-z_0|<R$ 上全纯，且 $z_0$ 是本性奇点。存在集合 $E\subseteq\mathbb C$，$\#E\le1$，使得对每个 $w\notin E$ 及每个 $0<r<R$，方程 $f(z)=w$ 在 $0<|z-z_0|<r$ 内有无穷多解。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.picard-little`](../nodes/thm.picard-little.md) Picard 小定理

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.picard-great.2.md)

refs: A. Eremenko, The work of Walter Bergweiler in value distribution of meromorphic functions (2024), pp. 1–2

## 说明
例外值指在某个充分小的去心圆盘内被遗漏的值。例如 $\exp(1/z)$ 在原点附近遗漏零。变量代换 $w=1/(z-z_0)$ 只把问题化到外域，不能直接应用关于整函数的小定理。

引用：`thm.picard-great`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
