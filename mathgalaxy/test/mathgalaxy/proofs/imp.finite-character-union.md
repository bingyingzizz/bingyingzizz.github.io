# 把有限个元素放到同一个链成员中
`imp.finite-character-union` · 推出 · strong 边 · 根 `../`

`def.finchar` 有限特征 + `def.chain` 链 + `def.union-inter` 并集与交集 → `prop.finite-character-union` 有限特征族对取子集与链并封闭

若 $B\subseteq A\in\mathcal A$，则 $B$ 的每个有限子集也是 $A$ 的有限子集，故属于 $\mathcal A$。再用 `def.finchar` 即得 $B\in\mathcal A$。由非空性特别有 $\emptyset\in\mathcal A$。

设 $F\subseteq\bigcup\mathcal C$ 有限非空。依次处理 $F$ 的有限个元素，先取一个含首元素的链成员，每增加一个元素，就取含该元素的成员与已有成员中较大的那个。由 `def.chain`，每次比较都能保留较大的成员。有限次后所得成员包含整个 $F$，因而 $F\in\mathcal A$。空子集已处理，故再用有限特征得链并仍属于该族。
