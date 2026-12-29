# 迷向向量　`def.isotropic-vector`
迷向向量：自己与自己正交的非零向量
layer 11 · 定义 · 多重线性与张量 · 抽象代数
[在星图里打开](../#n=def.isotropic-vector)　·　[节点索引](../index.md)

给定对称双线性型 $\beta$，写 $q(x)=\beta(x,x)$。若 $v\ne0$ 且 $q(v)=0$，称 $v$ 为**迷向向量**。存在这种向量的型称为迷向型，否则称为非迷向型，也称各向异性型。

## 为什么成立（入边，证明在 proofs/）
- [`def.bilinear-form`](../nodes/def.bilinear-form.md) 双线性型：用到了定义 双线性型　[proofs/dep.iso-bf.md](../proofs/dep.iso-bf.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 2 页](./def.isotropic-vector.2.md)

refs: J. Voight, Quaternion Algebras, Definition 4.2.18

## 说明
在实平面上，$q(x,y)=x^2-y^2$ 的零集是两条直线 $y=\pm x$，去掉原点后才是迷向向量的集合。高维的零集可以包含无穷多条直线，例如 $x^2+y^2-z^2=0$。

引用：`def.isotropic-vector`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
