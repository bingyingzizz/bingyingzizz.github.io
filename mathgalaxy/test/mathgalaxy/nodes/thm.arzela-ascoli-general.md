# 广义 Arzelà–Ascoli　`thm.arzela-ascoli-general`
广义 Arzelà–Ascoli：全有界 $\iff$ 等度连续 + 逐点全有界
layer 24 · 定理 · C(K) 与 Stone–Weierstrass · 泛函分析
[在星图里打开](../#n=thm.arzela-ascoli-general)　·　[节点索引](../index.md)

特例 · [Arzelà–Ascoli 定理](./thm.arzela-ascoli.md)

设 $K$ 为紧拓扑空间，$(E, d)$ 为度量空间，$\mathcal{H} \subseteq C(K, E)$。则下列**等价**：

1. $\mathcal{H}$ 在 $(C(K,E), \Delta)$ 中**全有界**；
2. (a) $\mathcal{H}$ 等度连续；(b) $\mathcal{H}(x) := \{f(x) : f \in \mathcal{H}\}$ 对每个 $x \in K$ **全有界**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.arzela-ascoli-general.2.md)

refs: J. R. Munkres, Topology, 2nd ed., §45, Lemmas 45.2–45.3, pp. 277–278（原书反向取紧值域，这里改用各取值集的有限网）；H. Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations (2011), §4.5, Theorem 4.25, p. 111（紧度量定义域上的有界实值函数族，一致等度连续推出相对紧）

> 说明见 `notes/thm.arzela-ascoli-general.md`

引用：`thm.arzela-ascoli-general`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
