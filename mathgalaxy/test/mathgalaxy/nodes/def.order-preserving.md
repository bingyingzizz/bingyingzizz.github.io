# 保序映射　`def.order-preserving`
保序映射（非严格单调）
layer 4 · 定义 · 序结构 · 序理论
[在星图里打开](../#n=def.order-preserving)　·　[节点索引](../index.md)

设 $(A,\preceq)$、$(B,\sqsubseteq)$ 是预序集。映射 $f:A\to B$ 称为**保序映射**，若对任意 $a,b\in A$，
$$a\preceq b\implies f(a)\sqsubseteq f(b).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.order-preserving.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.order-preserving.3.md)

refs: T. Leinster, Basic Category Theory, §1.2, Example 1.2.9, p. 22（预序集与偏序集的保序映射）

## 说明
不要求反向蕴含，也不要求单射。常值映射就是保序的。对于偏序集，还可要求严格比较 $a\prec b$ 蕴含像的严格比较 $f(a)\prec f(b)$，这称严格保序，比这里的条件更强。偏序集间的双射若正反两向均保序，才是 `def.order-iso`。

引用：`def.order-preserving`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
