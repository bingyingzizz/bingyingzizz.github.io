# 共尾函子　`def.cofinal-functor`　·　说明
根 `../`

对每个 $i$，逗号范畴 $i\downarrow F$ 非空表示存在箭头 $i\to F(j)$。连通性要求任意两个这样的选择可以由有限条方向允许交替的态射连接起来。正是这两个条件使沿 $F$ 限制图后仍能算出原来的余极限，见 `thm.cofinal-colimit`。

计算极限时要改用方向相反的箭头 $F(j)\to i$，相应的概念是 `def.coinitial-functor`。

例如 $J\to\mathbf 1$ 共尾当且仅当 $J$ 非空且连通。通常次序下的含入 $\mathbb N\to\mathbb Z$ 也是共尾的。若函子 $U:\mathcal D\to\mathcal C$ 有左伴随 $L$，则单位给出 $c\downarrow U$ 的始对象 $(Lc,\eta_c)$，由伴随双射，对每个 $c\to U(d)$ 恰有一个对应的 $Lc\to d$。因此该逗号范畴非空且连通，$U$ 共尾，参见 `prop.adjunction-triangles`。

> 续见 notes/def.cofinal-functor.2.md
