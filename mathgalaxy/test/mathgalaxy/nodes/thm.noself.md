# 无自属集合　`thm.noself`
任何集合都不属于自身
layer 3 · 定理 · ZFC 公理系统 · 集合论
[在星图里打开](../#n=thm.noself)　·　[节点索引](../index.md)

一般结论 · [正则公理排除隶属下降链](./prop.membership-descent.md)
所属主题 · [正则公理](./ax.found.md)

对任意集合 $A$，都有 $A\notin A$。

## 为什么成立（入边，证明在 proofs/）
- [`ax.found`](../nodes/ax.found.md) 正则公理 + [`ax.pair`](../nodes/ax.pair.md) 配对公理：对单点集 $\{A\}$ 应用正则公理　[proofs/imp.found-to-noself.md](../proofs/imp.found-to-noself.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./thm.noself.2.md)

refs: Andrew Marks, Set Theory (Updated January 31, 2026), §2, Proposition 2.1, p.10

## 说明
取单点集 $\{A\}$ 与取元素 $A$ 是两件事。总有 $A\in\{A\}$，但不可能有 $A\in A$。

本定理依赖正则公理。Russell 悖论所说明的「没有包含一切集合的集合」不需要它，见 `prop.no-universal-set`。

引用：`thm.noself`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
