# 余滤过范畴　`def.cofiltered-category`　·　说明
根 `../`

取对偶把滤过范畴变成余滤过范畴，余极限变成极限，Ind 对象对应 Pro 对象。

例如计算 $p$ 进整数 $\mathbb{Z}_{p} = \varprojlim_{n} \mathbb{Z}/p^{n}$ 时，从高次幂模数向低次幂模数约化。通常次序下的 $\mathbb N$ 是滤过范畴，所以这里使用的 $\mathbb N^{\mathrm{op}}$ 是余滤过范畴。

余滤过性是对指标范畴的要求。沿这种指标取的极限称为**余滤过极限**。余滤过范畴中的有限图都有锥，见 `prop.filtered-finite-cocones`。换用较小的指标计算极限时，用到的是共始函子，见 `thm.coinitial-limit`。
