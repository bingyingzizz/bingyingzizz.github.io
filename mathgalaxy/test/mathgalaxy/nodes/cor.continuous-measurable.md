# 连续 ⟹ Borel 可测　`cor.continuous-measurable`
连续函数是 Borel 可测的
layer 6 · 推论 · 可测函数与收敛 · 实变函数+数学分析+拓扑学
[在星图里打开](../#n=cor.continuous-measurable)　·　[节点索引](../index.md)

设 $X, Y$ 是拓扑空间，各配 **Borel $\sigma$-代数** $\mathfrak{B}_X, \mathfrak{B}_Y$。则**连续**映射自动是 Borel 可测的：

$f : X \to Y$ **连续** $\implies f$ 是 $(\mathfrak{B}_X, \mathfrak{B}_Y)$-**可测**的

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.continuous-measurable.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./cor.continuous-measurable.4.md)

refs: Folland, Real Analysis, §2.1；Halmos, Measure Theory, §18

## 说明
这里的可测结构由开集生成，因而检验开集的原像就够了。若值域改配更大的可测结构，例如用实轴上的 Lebesgue 可测集替代 $\mathfrak{B}_Y$，连续性本身就未必足够。具体的连续映射与例外集见 `ex.lebesgue-composition`。

引用：`cor.continuous-measurable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
