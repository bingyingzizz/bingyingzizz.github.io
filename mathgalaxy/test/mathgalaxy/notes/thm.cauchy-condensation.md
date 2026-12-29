# Cauchy 凝聚判别法　`thm.cauchy-condensation`　·　说明
根 `../`

当 $2^k\le n<2^{k+1}$ 时，非增性给出 $a_{2^{k+1}}\le a_n\le a_{2^k}$。下界取自下一组的首项，本组的最小项为 $a_{2^{k+1}-1}$。

例如 $\sum_{n=2}^\infty 1/(n\ln n)$ 从 $n=2$ 开始分组，凝聚级数为 $\sum_{k=1}^\infty 2^k/(2^k\ln 2^k)=(1/\ln2)\sum_{k=1}^\infty1/k$，所以发散。
