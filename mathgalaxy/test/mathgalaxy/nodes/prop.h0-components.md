# H₀ 与分支　`prop.h0-components`
$H_{0}(X)$ 是道路连通分支上的自由阿贝尔群
layer 23 · 命题 · 同调群 · 拓扑学
[在星图里打开](../#n=prop.h0-components)　·　[节点索引](../index.md)

设 $X \ne \emptyset$，$\pi_{0}(X)$ 是它的**道路连通分支**之集。则

$$H_{0}(X) \;\cong\; \bigoplus_{C \in \pi_{0}(X)} \mathbb{Z}.$$

对每个分支 $C$，其中各点表示同一个零次同调类 $e_C$。这些类构成 $H_{0}(X)$ 的一组基。特别地

$$\tilde{H}_{0}(X) = 0 \iff \lvert\pi_{0}(X)\rvert=1.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.h0-components.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.h0-components.4.md)

refs: A. Hatcher, Algebraic Topology, §2.1, Propositions 2.6–2.7, pp. 109–110

## 说明
约化零次同调是增广映射 $\bigoplus_{C\in\pi_0(X)}\mathbb Z\to\mathbb Z$ 的核，增广将有限支撑的坐标相加。例如 $S^0$ 有两个点，故 $\widetilde H_0(S^0)=\{(a,-a):a\in\mathbb Z\}$。

引用：`prop.h0-components`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
