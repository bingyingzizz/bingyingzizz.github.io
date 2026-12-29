# Cauchy–Schwarz 不等式　`thm.cauchy-schwarz`
Cauchy–Schwarz 不等式
layer 23 · 定理 · 内积空间与正交性 · 抽象代数+数学分析
[在星图里打开](../#n=thm.cauchy-schwarz)　·　[节点索引](../index.md)

设 $V$ 是内积空间，$u, v \in V$。则

$$|\langle u, v \rangle| \le \|u\|\,\|v\|,$$

等号成立当且仅当 $u, v$ **线性相关**。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.inner-induced-metric`](../nodes/prop.inner-induced-metric.md) 内积诱导范数与距离

- …另有出边，续页见 [第 4 页](./thm.cauchy-schwarz.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cauchy-schwarz.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 6.14；Hoffman–Kunze, Linear Algebra, Ch. 8

## 说明
当 $v\ne0$ 时，$|\langle u,v\rangle|/\|v\|$ 是 $u$ 在 $v$ 方向上的正交投影的长度，不等式说它不超过 $\|u\|$。在实内积空间中，对非零的 $u,v$，$\langle u,v\rangle/(\|u\|\,\|v\|)$ 因此落在 $[-1,1]$ 中，可用来定义两个向量的夹角。

引用：`thm.cauchy-schwarz`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
