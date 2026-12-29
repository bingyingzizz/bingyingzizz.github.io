# 左右陪集的划分与对应　`prop.coset-partition`
左右陪集的划分与对应
layer 18 · 命题 · 代数结构 · 抽象代数
[在星图里打开](../#n=prop.coset-partition)　·　[节点索引](../index.md)

所属主题 · [正规子群](./def.normal-subgroup.md)

对任意子群 $H\le G$，不同的左陪集构成 $G$ 的划分，且 $aH=bH\iff a^{-1}b\in H$。右陪集也构成划分。取逆给出从左陪集全体到右陪集全体的双射 $gH\mapsto Hg^{-1}$，故两者的基数都等于 $[G:H]$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.quotient-group-construction`](../nodes/prop.quotient-group-construction.md) 商群乘法与自然投影

- …另有出边，续页见 [第 4 页](./prop.coset-partition.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.coset-partition.2.md)

refs: J. S. Milne, Group Theory, v4.01, Proposition 1.25, p. 17 and 1.29, p. 18

## 说明
这里不需要群有限，也不要求子群正规。有限群的计数公式见 `thm.lagrange`。

引用：`prop.coset-partition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
