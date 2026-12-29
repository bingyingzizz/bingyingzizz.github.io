# 完备性 ⟺ 不破坏可测性　`prop.complete-measurable`
$\mu$ 完备 $\iff$ 几乎处处相等 / 几乎处处收敛不破坏可测性
layer 24 · 命题 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=prop.complete-measurable)　·　[节点索引](../index.md)

所属主题 · [完备测度](./def.complete-measure.md)

设 $(X, \mathcal{M}, \mu )$ 是测度空间，函数取复值（或扩充实值）。则 $\mu$ **完备**当且仅当下面两条都成立：

**(a)** 若 $f$ 可测，且 $f=g$ 几乎处处成立，则 $g$ 可测。

**(b)** 若每个 $f_n$ 可测，且 $f_n\to f$ 几乎处处成立，则 $f$ 可测。

（这里的“几乎处处相等”指存在 $N \in \mathcal{M}$，$\mu(N) = 0$，使 $f = g$ 于 $N^{c}$。）

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.complete-measurable.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.complete-measurable.4.md)

refs: Folland, Real Analysis, Prop. 2.11

> 说明见 `notes/prop.complete-measurable.md`

引用：`prop.complete-measurable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
