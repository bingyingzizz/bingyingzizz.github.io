# 度的基本性质　`prop.degree-laws`
自映射的度在同伦下不变且对复合相乘
layer 32 · 命题 · 同调群 · 拓扑学
[在星图里打开](../#n=prop.degree-laws)　·　[节点索引](../index.md)

所属主题 · [映射的度](./def.degree.md)

对 $n\ge1$ 及 $S^{n-1}$ 的连续自映射 $f,g$，度存在且唯一，与两端同时选用的生成元无关，并有 $\deg(1)=1$，$\deg(g\circ f)=\deg g\deg f$。同伦映射的度相等，常值映射的度为零。

## 为什么成立（入边，证明在 proofs/）
- [`def.degree`](../nodes/def.degree.md) 映射的度 + [`thm.sphere-homology`](../nodes/thm.sphere-homology.md) 球面的同调 + [`prop.reduced-homology-properties`](../nodes/prop.reduced-homology-properties.md) 约化同调的函子性：考察约化同调的生成元　[proofs/imp.degree-laws.md](../proofs/imp.degree-laws.md)

- …另有入边，续页见 [第 2 页](./prop.degree-laws.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.degree-laws.3.md)

refs: A. Hatcher, Algebraic Topology, §2.2, p. 134（零维用约化同调延伸）

引用：`prop.degree-laws`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
