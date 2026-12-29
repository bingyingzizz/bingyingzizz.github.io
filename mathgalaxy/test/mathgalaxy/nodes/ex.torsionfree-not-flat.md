# 无挠但不平坦　`ex.torsionfree-not-flat`
二元多项式环中两个未定元生成的理想无挠但不平坦
layer 27 · 例 · 平坦模 · 同调代数
[在星图里打开](../#n=ex.torsionfree-not-flat)　·　[节点索引](../index.md)

所属主题 · [平坦模](./def.flat-module.md)

设 $k$ 是域，$R=k[x,y]$，$I=(x,y)$ 是由两个未定元生成的理想。作为 $R$-模，$I$ 无挠但不平坦。具体地，乘法映射 $I\otimes_R I\to I$ 把非零元素 $x\otimes y-y\otimes x$ 送到零。因此整环上的无挠模未必平坦。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./ex.torsionfree-not-flat.2.md)

refs: C. A. Weibel, An Introduction to Homological Algebra (1994), Definition 3.2.1, p. 68（平坦性定义；非零张量由本条的平衡映射直接检验）

## 说明
由 `prop.pid-torsionfree-flat`，这样的例子不会出现在主理想整环上。投射模都平坦，所以 $I$ 也不投射。用自由消解直接证明后一点的方法见 `ex.polynomial-residue-pd`。

引用：`ex.torsionfree-not-flat`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
