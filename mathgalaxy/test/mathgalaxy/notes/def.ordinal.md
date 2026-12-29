# 序数　`def.ordinal`　·　说明
根 `../`

两个条件里的“传递”含义不同。集合的传递性说每个元素也是子集，第二条里的传递性说，$\alpha$ 的元素 $x,y,z$ 满足 $x\in y\in z$ 时有 $x\in z$。两者合起来可推出序数的每个元素仍是序数，见 `lem.ordinal-elements`。

开头的三个序数是 $\emptyset$、$\{\emptyset\}$ 和 $\{\emptyset,\{\emptyset\}\}$。

两个条件缺一不可。集合 $\{\{\emptyset\}\}$ 只有一个元素，隶属关系在它上面是严格良序，但它不传递。集合 $\{\emptyset,\{\emptyset\},\{\{\emptyset\}\}\}$ 传递，但 $\emptyset$ 与 $\{\{\emptyset\}\}$ 互不属于对方，所以它也不是序数。

序数记录的是良序的类型，不是元素的多少。不同的序数可以等势，见 `prop.initial-ordinal`。
