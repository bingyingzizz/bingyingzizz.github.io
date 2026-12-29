# 共始函子　`def.coinitial-functor`　·　说明
根 `../`

两种说法等价，因为 $i\downarrow F^{\mathrm{op}}$ 正是 $F\downarrow i$ 的反范畴，而反转全部箭头不影响范畴是否非空、是否连通。

共尾函子用来换余极限的指标，共始函子用来换极限的指标，见 `thm.coinitial-limit`。

例如 $J\to\mathbf 1$ 共始当且仅当 $J$ 非空且连通。通常次序下，非正整数到 $\mathbb Z$ 的含入共始，却不共尾，因为没有非正整数大于或等于 $1$。若函子 $L:\mathcal C\to\mathcal D$ 有右伴随 $R$，则余单位给出 $L\downarrow d$ 的终对象 $(Rd,\varepsilon_d)$，因此 $L$ 共始。
