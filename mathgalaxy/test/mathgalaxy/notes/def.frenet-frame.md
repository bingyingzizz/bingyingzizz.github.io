# 曲率与挠率　`def.frenet-frame`　·　说明
根 `../`

曲率为零时，$T'$ 不能确定主法向。半径为 $R$ 的圆有 $\kappa=1/R$，且 $B$ 恒定，故 $\tau=0$。

反向行进时 $T,B$ 变号而 $N$ 不变，曲率与挠率也不变。对任意正则参数的计算见 `prop.frenet-parameter-formulas`，空间的旋转、平移和反射对它们的影响见 `prop.frenet-rigid-motion`。

本条采用 Tu 习题 2.9 的符号。do Carmo 定义 $B'=\tau_{\mathrm{dC}}N$，故 $\tau_{\mathrm{dC}}=-\tau$。使用不同教材时，`thm.frenet-serret` 中含挠率的两项须同时换号。
