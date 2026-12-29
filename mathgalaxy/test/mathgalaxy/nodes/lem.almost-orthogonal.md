# 几乎正交引理　`lem.almost-orthogonal`
闭真子空间外的单位向量（Riesz 引理）
layer 25 · 引理 · 赋范空间与有界算子 · 泛函分析
[在星图里打开](../#n=lem.almost-orthogonal)　·　[节点索引](../index.md)

设 $F \subset E$ 是赋范空间 $E$ 的**闭**真子空间。则对每个 $\varepsilon \in (0,1)$ 存在 $e \in E$ 使

$$\|e\| = 1, \qquad d(e, F) := \inf_{y \in F} \|e - y\| \ge 1 - \varepsilon .$$

这里点到子空间的距离是它与子空间中各点的距离的下确界。

## 它能推出什么 / 谁在用它
- ⇒ [`thm.riesz-ball-compact`](../nodes/thm.riesz-ball-compact.md) 单位球紧 ⟺ 有限维

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.almost-orthogonal.2.md)

refs: M. Drake, MIT 18.102, Introduction to Functional Analysis (Spring 2024), notes by S. Das, Lemma 4.18, p. 23

> 说明见 `notes/lem.almost-orthogonal.md`

引用：`lem.almost-orthogonal`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
