# 等变映射　`def.equivariant-map`
等变映射
layer 7 · 定义 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=def.equivariant-map)　·　[节点索引](../index.md)

设群 $G$ 左作用于集合 $X,Y$。映射 $f:X\to Y$ 称为 $G$-等变映射，若对所有 $g\in G$、$x\in X$ 有 $f(g\cdot x)=g\cdot f(x)$。

## 为什么成立（入边，证明在 proofs/）
- [`def.function`](../nodes/def.function.md) 映射：用到了定义 映射　[proofs/dep.equivariant-map-uses-function.md](../proofs/dep.equivariant-map-uses-function.md)

- …另有入边，续页见 [第 2 页](./def.equivariant-map.2.md)

## 它能推出什么 / 谁在用它
- 被 [`prop.orbit-coset-bijection`](../nodes/prop.orbit-coset-bijection.md) 轨道与稳定子陪集的双射 用

refs: J. S. Milne, Group Theory (v4.01), Ch. 4, Definition and examples, p. 58, paragraph on maps of G-sets

- …另有出边，续页见 [第 3 页](./def.equivariant-map.3.md)

## 说明
等变性要求先作用再映射与先映射再作用得到相同结果。这样的映射正是 $G$-集合范畴的态射。

引用：`def.equivariant-map`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
