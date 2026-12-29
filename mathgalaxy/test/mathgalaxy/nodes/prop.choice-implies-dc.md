# 选择公理推出依赖选择　`prop.choice-implies-dc`
选择公理推出依赖选择原理
layer 8 · 命题 · 选择原理 · 序理论+集合论
[在星图里打开](../#n=prop.choice-implies-dc)　·　[节点索引](../index.md)

所属主题 · [依赖选择原理](./def.dependent-choice.md)

在 ZF 中，若选择公理成立，则依赖选择原理成立。

## 为什么成立（入边，证明在 proofs/）
- [`ax.choice`](../nodes/ax.choice.md) 选择公理 + [`ax.repl`](../nodes/ax.repl.md) 替换公理模式 + [`thm.induction`](../nodes/thm.induction.md) 归纳原理与递推定义：先选定每个点的后继，再作自然数递推　[proofs/imp.choice-implies-dc.md](../proofs/imp.choice-implies-dc.md)
- [`def.dependent-choice`](../nodes/def.dependent-choice.md) 依赖选择原理：用到了定义 依赖选择原理　[proofs/dep.dc-conclusion.md](../proofs/dep.dc-conclusion.md)

refs: A. Marks, Set Theory (2026-01-31), Exercise 4.26, p. 22, n. 11

引用：`prop.choice-implies-dc`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
