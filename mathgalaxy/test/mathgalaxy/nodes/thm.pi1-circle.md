# 圆周的基本群　`thm.pi1-circle`
$\pi_{1}(S^{1}, 1) \cong \mathbb{Z}$：绕数是一个完全的不变量
layer 31 · 定理 · 基本群 · 拓扑学
[在星图里打开](../#n=thm.pi1-circle)　·　[节点索引](../index.md)

令 $p : \mathbb{R} \to S^{1}$，$p(t) = e^{2\pi i t}$（这是覆叠映射）。对以 $1 \in S^{1}$ 为基点的闭道路 $\alpha$，取唯一提升 $\tilde{\alpha}$ 且 $\tilde{\alpha}(0) = 0$，定义

$$\deg[\alpha] := \tilde{\alpha}(1) \in \mathbb{Z}$$

（**绕数**，也叫**度数**）。则 $\deg$ 是良定义的群同构

$$\deg : \pi_{1}(S^{1}, 1) \xrightarrow{\ \cong\ } \mathbb{Z}.$$

度数为 $n$ 的类由 $\alpha_n(t)=e^{2\pi i nt}$ 代表，只有 $n=\pm1$ 时该类才生成基本群。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.pi1-circle.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.pi1-circle.3.md)

refs: A. Hatcher, Algebraic Topology, §1.1, Theorem 1.7, pp. 29–30

## 说明
度数用连续提升定义，不要求环路可微。若环路分段光滑，则它也等于复积分 $\frac{1}{2\pi i}\int_\alpha dz/z$。

引用：`thm.pi1-circle`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
