# 按见证元素比较像的交与交的像
`imp.image-operations` · 推出 · strong 边 · 根 `../`

`def.preimage` 像与原像 + `def.bijection` 单射 / 满射 / 双射 + `def.union-inter` 并集与交集 + `ax.ext` 外延公理 → `prop.image-operations` 像保持并与单射判据

元素属于并集的像，恰好表示它等于某个 $A_i$ 中元素的像，也就是属于各像的并。交集中的同一元素可同时见证它的像属于两个像集，故包含成立。

若 $f$ 单射，$y=f(a)=f(d)$ 且 $a\in A,d\in D$，则 $a=d\in A\cap D$，故反向包含也成立。若不单，取两个不同且像相同的点构成两个单点集。它们的交为空，像的交却非空。
