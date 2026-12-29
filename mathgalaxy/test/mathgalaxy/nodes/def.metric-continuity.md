# 度量空间的连续　`def.metric-continuity`
度量空间之间的连续性（$\varepsilon$-$\delta$）
layer 20 · 定义 · 度量空间 · 拓扑学+数学分析
[在星图里打开](../#n=def.metric-continuity)　·　[节点索引](../index.md)

一般概念 · [连续映射](./def.continuous-map.md)

设 $(X, d)$、$(Y, \rho)$ 是度量空间，$f : X \to Y$，$x_0 \in X$。

称 $f$ 在 $x_0$ **连续**，若

$$\forall \varepsilon > 0\ \exists \delta > 0:\quad d(x, x_0) < \delta \implies \rho(f(x), f(x_0)) < \varepsilon .$$

称 $f$ 连续，若它在每点连续。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.metric-continuity.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.metric-continuity.3.md)

refs: Rudin, Principles of Mathematical Analysis, Ch. 4；Munkres, Topology, Ch. 2

## 说明
与开集原像判据的等价性见 `prop.metric-continuity-equiv`。实数取通常距离时得到 `def.continuous`。

引用：`def.metric-continuity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
