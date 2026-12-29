# 全变差的规范有界变差性质　`lem.nbv-variation`
$T_F(-\infty) = 0$；F 右连续 $\implies T_F$ 右连续
layer 22 · 引理 · 有界变差与绝对连续 · 实变函数+数学分析
[在星图里打开](../#n=lem.nbv-variation)　·　[节点索引](../index.md)

所属主题 · [有界变差函数](./def.bounded-variation.md)

设 $F \in BV$。则

- $T_F(-\infty) = 0$；
- 若 $F$ **右连续**，则 $T_F$ 也右连续，因而 $T_F\in NBV$。

## 为什么成立（入边，证明在 proofs/）
- [`prop.variation-additive`](../nodes/prop.variation-additive.md) 全变差的区间可加性：用分割的首段估计两端极限　[proofs/imp.nbv-variation-tail.md](../proofs/imp.nbv-variation-tail.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./lem.nbv-variation.3.md)

refs: Folland, Real Analysis, 2nd ed., Lemma 3.28, p. 104

- …另有入边，续页见 [第 2 页](./lem.nbv-variation.2.md)

## 说明
即使原函数在负无穷处有非零极限，全变差函数也从零起算。右连续性使得 $T_F$ 本身能作为归一化分布函数。

引用：`lem.nbv-variation`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
