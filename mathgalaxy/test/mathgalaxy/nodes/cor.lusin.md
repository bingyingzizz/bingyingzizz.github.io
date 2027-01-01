# Лузин 定理　`cor.lusin`
Лузин 定理：去掉测度任意小的集合后，可测函数在剩余紧集上连续
layer 36 · 推论 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=cor.lusin)　·　[节点索引](../index.md)

记 $m$ 为 Lebesgue 测度。设 $f : [a, b] \to \mathbb{C}$ 是 Lebesgue 可测的。则对任意 $\varepsilon > 0$，存在**紧集** $E \subseteq [a, b]$ 使

$$m([a,b]\setminus E)<\varepsilon$$
且 $f|_E$ **连续**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.lusin.2.md)

refs: Folland, Real Analysis, 2nd ed., §2.4, Exercise 44

## 说明
保留集可以选成紧集，并不要求任何满足连续性与测度条件的保留集都紧。例如常函数在区间删去一个内点之后仍连续，删去的集合测度为零，余集却不紧。

引用：`cor.lusin`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
