# 由态射是否存在恢复预序
`imp.preorder-as-category` · 推出 · strong 边 · 根 `../`

`def.category` 范畴 + `def.preorder` 预序 + `def.equivalence-relation` 等价关系 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.cat-equivalence` 范畴等价 + `def.quotient-set` 商集与等价类 + `ax.choice` 选择公理 + `def.order-preserving` 保序映射 → `prop.preorder-as-category` 预序集就是「Hom 至多一元」的小范畴

令 $x\sim y$ 表示 $x\le y$ 且 $y\le x$。自反性与传递性保证此关系是等价关系。由传递性，$[x]\le[y]$ 当且仅当 $x\le y$ 与代表无关。该商序继承自反性和传递性，反对称性由等价类的定义给出。由选择公理为每个等价类选一个代表，得到保序截面 $s$。商映射 $q$ 满足 $qs=1$，而 $sq(x)$ 与 $x$ 之间两向均有箭头，互为逆且由唯一性自动自然。因此 $sq\cong1$。
