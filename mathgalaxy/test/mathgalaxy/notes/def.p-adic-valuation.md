# 有理数上的 p 进赋值　`def.p-adic-valuation`　·　说明
根 `../`

对非零分数 $u/v$，由 `thm.fundamental-arithmetic` 将分子分母中的 $p$ 因子分别提出，指数之差就是 $m$。若 $u/v=u'/v'$，比较 $uv'=u'v$ 两边的 $p$ 指数可知差值与表示无关。乘法与加法估计见 `lem.valuation-laws`。

`def.ring-valuation` 采用乘法记号。这里的加法阶经 $m\mapsto p^{-m}$（$+\infty\mapsto0$）化为 `def.p-adic-absolute-value`，其乘法值群可取 $p^{\mathbb Z}$。这是反转次序的记号对应：由 `lem.valuation-laws` 得乘法赋值的等式和强三角不等式，比较大小时也反向。这里的 $\operatorname{ord}_p$ 本身不是上述乘法记号的映射。
