# 收缩引理　`lem.shrink`
正规空间里点有限开覆盖可以收缩
layer 12 · 引理 · 仿紧与单位分解 · 拓扑学
[在星图里打开](../#n=lem.shrink)　·　[节点索引](../index.md)

设 $X$ 是**正规**空间，$\mathcal{U} = \{ U_{i} \}_{i \in I}$ 是 $X$ 的**点有限开覆盖**。则存在 $X$ 的开覆盖 $\mathcal{V} = \{ V_{i} \}_{i \in I}$（**指标集相同**）使

$$V_{i} \subseteq \overline{V_{i}} \subseteq U_{i}\qquad (i \in I),$$

这样的 $\mathcal{V}$ 叫 $\mathcal{U}$ 的一个**收缩**（shrinking）。它仍点有限；若原覆盖局部有限，则收缩后的覆盖也局部有限。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.shrink.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./lem.shrink.4.md)

refs: R. Engelking, General Topology (revised ed.), Theorem 1.5.18, pp. 44–45 (point-finite shrinking; book uses Zorn, here uses transfinite recursion)

> 说明见 `notes/lem.shrink.md`

引用：`lem.shrink`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
