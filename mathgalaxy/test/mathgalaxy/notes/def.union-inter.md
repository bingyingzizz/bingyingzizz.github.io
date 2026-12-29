# 并集与交集　`def.union-inter`　·　说明
根 `../`

并集的存在性由 `ax.union` 保证，二元并另见 `thm.binunion`。非空族的交集存在，见 `prop.family-intersection`。

空族的并是空集。不指定全集时，空族的交所要求的条件对一切 $x$ 都成立，而由 `prop.no-universal-set`，没有集合以一切集合为元素，所以这时空族的交没有定义。不同教材对空族的交可能另有规定，阅读时要核对。

两种运算的分配律见 `prop.set-distributive-laws`，取补时的互换见 `prop.de-morgan-sets`。
