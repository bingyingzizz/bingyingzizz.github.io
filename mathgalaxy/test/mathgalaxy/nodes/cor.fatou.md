# Fatou 的推论　`cor.fatou`
$f_{n} \to f \text{a.e.} \implies \int f \le \liminf \int f_{n}$
layer 31 · 推论 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=cor.fatou)　·　[节点索引](../index.md)

一般结论 · [Fatou 引理](./lem.fatou.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\{f_n\} \subseteq L^+$，$f \in L^+$，且 $f_n \to f$ a.e.。则

$$\int f \le \liminf_{n\to\infty} \int f_n$$

## 为什么成立（入边，证明在 proofs/）
- [`lem.fatou`](../nodes/lem.fatou.md) Fatou 引理 + [`prop.nonnegative-integral-order`](../nodes/prop.nonnegative-integral-order.md) 非负积分的单调性与零集不变性：Fatou 引理 $\implies \text{a.e.}$ 版本的 Fatou　[proofs/imp.fatou-corollary.md](../proofs/imp.fatou-corollary.md)

refs: Folland, Real Analysis, §2.2；Rudin, Real and Complex Analysis, Ch. 1

- …另有入边，续页见 [第 2 页](./cor.fatou.2.md)

## 说明
几乎处处收敛只保证 $\liminf f_n = f$ 几乎处处成立。这已经足以保证两边积分相同，从而可用 Fatou 引理。

引用：`cor.fatou`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
