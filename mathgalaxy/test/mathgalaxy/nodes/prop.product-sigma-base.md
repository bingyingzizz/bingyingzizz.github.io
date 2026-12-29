# 积 σ-代数的生成基　`prop.product-sigma-base`
把各坐标的 σ-代数换成生成元，积 σ-代数不变
layer 7 · 命题 · 乘积测度与 Fubini · 实变函数+数学分析
[在星图里打开](../#n=prop.product-sigma-base)　·　[节点索引](../index.md)

所属主题 · [积 σ-代数](./def.product-sigma.md)

设每个 $\mathcal{M}_\alpha = \mathcal{M}(\mathcal{E}_\alpha )$（即 $\mathcal{M}_\alpha$ 由 $\mathcal{E}_\alpha$ 生成）。令

$$\mathcal{F} = \{ \pi _\alpha^{-1}(E_\alpha) : E_\alpha \in \mathcal{E}_\alpha, \alpha \in A \}$$

则

$$\otimes _{\alpha \in A} \mathcal{M}_\alpha = \mathcal{M}(\mathcal{F})$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.product-sigma-base.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.product-sigma-base.3.md)

refs: Folland, Real Analysis, §1.2

## 说明
计算积 $\sigma$ 代数时，每个坐标只需使用一个生成族。这里允许任意指标集；将柱集换成一般矩形时，须注意指标集的大小，见 `prop.product-sigma-generated`。

引用：`prop.product-sigma-base`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
