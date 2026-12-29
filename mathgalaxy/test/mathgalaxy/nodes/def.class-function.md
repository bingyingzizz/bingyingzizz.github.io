# 类函数　`def.class-function`
类函数
layer 8 · 定义 · 特征标与特征标表 · 抽象代数
[在星图里打开](../#n=def.class-function)　·　[节点索引](../index.md)

设 $G$ 为群，$F$ 为域。函数 $f:G\to F$ 称为类函数，若对所有 $g,h\in G$ 有 $f(hgh^{-1})=f(g)$；等价地，$f$ 在共轭作用的每个轨道（共轭类）上为常数。

## 为什么成立（入边，证明在 proofs/）
- [`def.field`](../nodes/def.field.md) 域：用到了定义 域　[proofs/dep.110-field-def-class-function.md](../proofs/dep.110-field-def-class-function.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.class-function.3.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, §3.2, p. 34（原书有限群；类函数定义本身不依赖有限性）

- …另有入边，续页见 [第 2 页](./def.class-function.2.md)

## 说明
对每个共轭类指定一个值，就得到一个类函数。群特征标为何落在这个空间里，见 `prop.character-class-function`。

引用：`def.class-function`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
