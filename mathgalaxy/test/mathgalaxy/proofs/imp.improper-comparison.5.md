# 反常积分的定义 + Cauchy 准则 $\implies$ 比较判敛
`imp.improper-comparison` · 推出 · strong 边 · 根 `../`

`def.improper-integral` 反常积分 + `thm.cauchy-criterion` Cauchy 收敛准则 + `prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.real-sup-approximation` 实数上确界的逼近判据 → `prop.improper-comparison` 反常积分的比较判敛

有上界：若有上界，由实数的确界原理，截断积分有有限上确界 $s$。对任意 $\varepsilon>0$，可取 $R_0$ 使 $I(R_0)>s-\varepsilon$，故 $R\ge R_0$ 时 $s-\varepsilon<I(R)\le s$。反之若收敛，由单调性，每个截断积分都不超过极限。多个端点时，各段非负，故总截断积分一致有界与各段分别一致有界等价。∎

> 第 1 步是全部关键：**反常积分的收敛问题被翻译成「尾部的积分可以任意小」**，从此与级数判敛的套路完全平行（级数的 Cauchy 准则也长这样）。
