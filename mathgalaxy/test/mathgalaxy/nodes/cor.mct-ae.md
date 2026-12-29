# 单调收敛定理（几乎处处版本）　`cor.mct-ae`
单调收敛定理的几乎处处版本
layer 30 · 推论 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=cor.mct-ae)　·　[节点索引](../index.md)

特例 · [单调收敛定理](./thm.mct.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\{f_n\} \subseteq L^+$，$f \in L^+$。若对**几乎处处的** $x$ 有

$$f_n(x) \uparrow  f(x), $$

则

$$\int f = \lim_{n\to\infty} \int f_n$$

## 为什么成立（入边，证明在 proofs/）
- [`thm.mct`](../nodes/thm.mct.md) 单调收敛定理 + [`prop.nonnegative-integral-order`](../nodes/prop.nonnegative-integral-order.md) 非负积分的单调性与零集不变性：逐点单调收敛 $\implies$ 几乎处处单调收敛　[proofs/imp.mct-ae.md](../proofs/imp.mct-ae.md)

refs: Folland, Real Analysis, §2.2；Rudin, Real and Complex Analysis, Ch. 1

- …另有入边，续页见 [第 2 页](./cor.mct-ae.2.md)

## 说明
可以取同一个可测零集容纳所有例外点。特别地，即使各相邻两项的比较分别有例外零集，也可先取这些零集的可数并。

引用：`cor.mct-ae`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
