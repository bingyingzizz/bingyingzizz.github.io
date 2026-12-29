# 用一对平行态射造出过多的态射
`imp.small-complete-preorder` · 推出 · strong 边 · 根 `../`

`def.category` 范畴 + `def.product` 积 / 余积 + `thm.cantor` Cantor 定理 + `prop.preorder-as-category` 预序集就是「Hom 至多一元」的小范畴 → `prop.small-complete-preorder` 小完备范畴是预序

由 `prop.preorder-as-category`，这样的小范畴就是预序集，$Z\le Y$ 表示存在态射 $Z\to Y$。一族对象 $(Y_i)$ 的积 $P$ 带有投影 $P\to Y_i$，所以是下界。任一下界 $Z$ 给出一族态射 $Z\to Y_i$，由泛性质得 $Z\to P$，即 $Z\le P$。故 $P$ 是最大下界。∎
