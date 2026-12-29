# 开覆盖下的 Euler 示性数　`prop.mv-euler-additivity`
用 Mayer–Vietoris 正合列计算 Euler 示性数
layer 31 · 命题 · 同调群 · 拓扑学
[在星图里打开](../#n=prop.mv-euler-additivity)　·　[节点索引](../index.md)

定义 $h(X)=\sum_{p\ge0}(-1)^p\operatorname{rank}H_p(X;\mathbb Z)$，其中 $\operatorname{rank}H_p(X;\mathbb Z)$ 表示整同调群的秩，要求各秩有限且高次秩为零。若 $X=U\cup V$ 为开覆盖，$U,V,U\cap V$ 均满足该条件，则 $X$ 也满足，且
$$h(X)=h(U)+h(V)-h(U\cap V).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.mv-euler-additivity.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.mv-euler-additivity.4.md)

refs: A. Hatcher, Algebraic Topology, §2.2, pp. 149–150（Mayer–Vietoris 正合列）；pp. 146–147（有限生成情形的交错秩计算）.

## 说明
阿贝尔群 $A$ 的秩指在非零整数处局部化所得向量空间的维数，即 $\dim_{\mathbb Q}S^{-1}A$，其中 $S=\mathbb Z\setminus\{0\}$。无需假设同调群有限生成，也无需假设开集有有限三角剖分。

引用：`prop.mv-euler-additivity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
