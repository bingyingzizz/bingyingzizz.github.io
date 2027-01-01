# 素数　`def.prime`　·　说明
根 `../`

乘积判据与定义的等价性见 `lem.euclid-prime-divisor`。在一般整环中要区分不可约元与素元，见 `def.irreducible-element`。整数 $1$ 只有一个正因数，若将它列入素数，分解中就可任意插入因子 $1$。

正素数是 `def.irreducible-element` 在整环 $\mathbb Z$ 中选取正代表的特例：这里仅有单位 $\pm1$。若 $p>1$，则没有介于 $1$ 与 $p$ 之间的正因数恰等价于每个分解 $p=ab$ 都有单位因子。由 `lem.euclid-prime-divisor`，这又等价于 $p$ 是 `def.prime-element`。这一等价仅指整数；一般整环中不可约元未必是素元。
