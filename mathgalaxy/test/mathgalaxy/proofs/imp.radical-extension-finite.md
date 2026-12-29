# 逐层用单生成次数公式，再用塔式次数公式
`imp.radical-extension-finite` · 推出 · strong 边 · 根 `../`

`def.radical-extension` 根式扩张 + `def.radical-tower` 根式塔 + `def.radical-step` 根式步 + `def.algebraic-element` 代数元与超越元 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `thm.tower-degree` 有限扩张的塔式次数公式 + `thm.finite-extension-characterization` 有限扩张的刻画 → `prop.radical-extension-finite` 根式扩张的有限性

按根式扩张的定义，选一座从 $F$ 到 $E$ 的根式塔。每个根式步 $K(\beta)/K$ 满足 $\beta^n=a\in K$，其中 $n\ge1$。因此 $\beta$ 是非零多项式 $X^n-a$ 的根，是 $K$ 上的代数元。由 `thm.simple-algebraic-degree`，这一步的次数等于极小多项式的次数，故有限。由 `thm.tower-degree` 逐层相乘可知 $[E:F]$ 有限，空塔时次数为 $1$。再由 `thm.finite-extension-characterization`，$E/F$ 是代数扩张。

> 有限个根式步给出有限代数扩张。
