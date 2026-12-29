# 交换环局部化的单对象范畴解释　`prop.ring-localization`
交换环的分式局部化给出乘法范畴的局部化
layer 17 · 命题 · 环、理想与局部化 · 抽象代数+范畴论
[在星图里打开](../#n=prop.ring-localization)　·　[节点索引](../index.md)

设 $R$ 是交换含幺环，$S$ 是其乘性子集。用 $B(R,\cdot)$ 表示以 $R$ 中元素为唯一对象的自态射、以乘法为复合的单对象范畴。则 $a\mapsto a/1$ 给出的函子
$$B(R,\cdot)\longrightarrow B(S^{-1}R,\cdot)$$
是将 $S$ 中态射变成同构的范畴局部化。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.ring-localization.2.md)

refs: The Stacks Project, §10.9, Definitions 10.9.1–2（交换环分式）；Le Stum, An introduction to condensed mathematics, Definition 1.4.11（范畴局部化；此处直接验证泛性质）

## 说明
这里遗忘了加法。目标范畴中的自态射只须能复合，分解函子并不需要保持加法。分式的构造见 `def.ring-localization`，运算的良定义性见 `prop.commutative-ring-localization`。

引用：`prop.ring-localization`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
