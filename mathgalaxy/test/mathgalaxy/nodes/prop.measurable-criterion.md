# 可测性的两条判定准则　`prop.measurable-criterion`
复合保持可测；只需在生成元上验证
layer 5 · 命题 · 可测函数与收敛 · 实变函数+数学分析
[在星图里打开](../#n=prop.measurable-criterion)　·　[节点索引](../index.md)

所属主题 · [可测函数](./def.measurable-function.md)

**(1) 复合**：若 $f : X \to Y$ 是 $(\mathcal{M}, \mathcal{N})$-可测、$g : Y \to Z$ 是 $(\mathcal{N}, \mathcal{O})$-可测，则 $g \circ  f$ 是 $(\mathcal{M}, \mathcal{O})$-可测。

**(2) 只需验证生成元**：若 $\mathcal{N} = \mathcal{M}(\mathcal{E})$，则 $f$ 可测当且仅当每个生成元的原像都可测：

$f : X \to Y$ **可测** $\iff f^{-1}(E) \in \mathcal{M}\quad  \forall E \in \mathcal{E}$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.measurable-criterion.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.measurable-criterion.4.md)

refs: Folland, Real Analysis, Prop. 2.1

> 说明见 `notes/prop.measurable-criterion.md`

引用：`prop.measurable-criterion`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
