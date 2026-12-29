# 一致等度连续　`def.uniformly-equicontinuous`
一致等度连续
layer 23 · 定义 · C(K) 与 Stone–Weierstrass · 泛函分析
[在星图里打开](../#n=def.uniformly-equicontinuous)　·　[节点索引](../index.md)

相关性质与结果 · [一致等度连续蕴含等度连续](./prop.uniform-equicontinuity-pointwise.md)

设 $(K, \delta)$ 和 $(E,d)$ 为度量空间，$\mathcal{H} \subseteq C(K, E)$。称 $\mathcal{H}$ **一致等度连续**，若

$$\forall \varepsilon > 0\ \exists \eta > 0:\quad \delta(x, y) < \eta \implies d(f(x), f(y)) < \varepsilon \quad (\forall f \in \mathcal{H},\ \forall x, y \in K).$$

即 $\eta$ 不依赖 $x, y, f$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.uniformly-equicontinuous.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.uniformly-equicontinuous.3.md)

refs: H. Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations (2011), §4.5, Theorem 4.25, p. 111（式 (21) 给出实值函数族的条件，这里用一般度量代替绝对差）

> 说明见 `notes/def.uniformly-equicontinuous.md`

引用：`def.uniformly-equicontinuous`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
