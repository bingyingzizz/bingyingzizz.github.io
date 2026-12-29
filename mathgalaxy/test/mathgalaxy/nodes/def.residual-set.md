# 剩余集　`def.residual-set`
拓扑空间中的剩余集
layer 7 · 定义 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=def.residual-set)　·　[节点索引](../index.md)

设 $X$ 为拓扑空间。子集 $A\subseteq X$ 称为 $X$ 中的 **剩余集**（residual set），若 $X\setminus A$ 在 $X$ 中为第一纲集。

## 为什么成立（入边，证明在 proofs/）
- [`def.meager-set`](../nodes/def.meager-set.md) 第一纲 / 第二纲：用到了定义 第一纲 / 第二纲　[proofs/dep.k08-residual-meager.md](../proofs/dep.k08-residual-meager.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.residual-set.3.md)

refs: W. Rudin, Functional Analysis, 2nd ed., Definition 2.1 and properties (a)–(d), pp. 42–43

- …另有入边，续页见 [第 2 页](./def.residual-set.2.md)

## 说明
此处纲性必须相对于环境空间 $X$，见 `def.meager-set`。剩余集和稠密 $G_\delta$ 集的关系见 `prop.baire-characterizations`；在 Baire 空间中可应用该刻画。剩余并非测度意义的几乎处处。

引用：`def.residual-set`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
