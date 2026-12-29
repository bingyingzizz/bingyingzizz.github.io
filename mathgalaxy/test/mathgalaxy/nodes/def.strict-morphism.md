# 严格态射　`def.strict-morphism`
严格态射
layer 16 · 定义 · 单满、子对象与像 · 范畴论
[在星图里打开](../#n=def.strict-morphism)　·　[节点索引](../index.md)

相关性质与结果 · [集合、阿贝尔群与拓扑空间中的严格态射](./prop.strict-morphism-examples.md)

设 $f:X\to Y$ 的像分解 $f=ma$ 与余像分解 $f=bq$ 都存在，其中 $m:I\to Y$ 为单态射，$q:X\to Q$ 为满态射。如果有同构 $c:Q\to I$ 使 $mcq=f$，称 $f$ 为**严格态射**。由 $m$ 左可消、$q$ 右可消，等式 $mcq=f$ 等价于 $cq=a$ 且 $mc=b$，也就是两个分解经同构 $c$ 对应。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.strict-morphism.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.strict-morphism.3.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Definition 1.3.11, Exercise 1.33, p. 24

## 说明
这里的像与余像按 `def.image` 的泛性质定义。比较同构的存在性取决于所在范畴，见 `prop.strict-morphism-examples`。

引用：`def.strict-morphism`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
