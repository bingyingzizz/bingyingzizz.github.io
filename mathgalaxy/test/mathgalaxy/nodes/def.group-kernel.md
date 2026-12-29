# 群同态的核　`def.group-kernel`
群同态的核
layer 7 · 定义 · 代数结构 · 抽象代数
[在星图里打开](../#n=def.group-kernel)　·　[节点索引](../index.md)

一般概念 · [核（范畴论）](./def.kernel.md)

群同态 $\varphi:G\to H$ 的**核**是目标群单位元的原像，即
$$\ker\varphi=\{g\in G:\varphi(g)=e_H\}.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.group-hom`](../nodes/def.group-hom.md) 群同态：用到了定义 群同态　[proofs/dep.group-hom-to-group-kernel.md](../proofs/dep.group-hom-to-group-kernel.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.group-kernel.2.md)

refs: J. S. Milne, Group Theory, v4.01, p. 20, Kernels and quotients；Birgit Richter, From Categories to Homotopy Theory, author draft, Example 7.1.8

## 说明
群范畴的零态射把所有元素送到单位元。核作为子群的含入正是范畴中的核。核是源群的正规子群，同态的像则位于目标群中。

引用：`def.group-kernel`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
