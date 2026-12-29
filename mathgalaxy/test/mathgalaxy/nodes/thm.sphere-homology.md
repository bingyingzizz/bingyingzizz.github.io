# 球面的同调　`thm.sphere-homology`
$H_{p}(S^{n})$：只有在 $p = 0$ 与 $p = n$ 处非平凡
layer 31 · 定理 · 同调群 · 拓扑学
[在星图里打开](../#n=thm.sphere-homology)　·　[节点索引](../index.md)

对 $n \ge 1$，球面的整系数奇异同调为：

$$H_{0}(S^{n}) = \mathbb{Z},\qquad H_{n}(S^{n}) = \mathbb{Z},$$
$$H_{p}(S^{n}) = 0 \quad (p \ne 0, n).$$

用约化同调，对所有 $n,p\ge0$ 统一写成

$$\tilde{H}_{p}(S^{n}) = \mathbb{Z} \ (p = n),\qquad \tilde{H}_{p}(S^{n}) = 0 \ (p \ne n).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.sphere-homology.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.sphere-homology.5.md)

refs: Hatcher, Algebraic Topology, §2.1, Corollary 2.14, p. 114；§2.2, Example 2.46, p. 150（Mayer–Vietoris 计算）

## 说明
约化同调剔除零次同调中来自基点的一份 $\mathbb Z$，因此两点组成的 $S^0$ 也满足统一公式。对 $n\ge2$，球面基本群平凡，而 $H_n(S^n)$ 仍能检测到顶维的非零类。

两种计算分别使用开覆盖的交集和单纯形的边界。

引用：`thm.sphere-homology`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
