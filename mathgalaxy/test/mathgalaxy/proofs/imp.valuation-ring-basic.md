# 比较两个非零元素的商
`imp.valuation-ring-basic` · 推出 · strong 边 · 根 `../`

`def.valuation-ring` 赋值环 + `def.local-ring` 局部环 + `def.integral-closure-in-ring` 环中的整闭包 + `def.field-of-fractions` 分式域 → `prop.valuation-ring-basic` 赋值环的局部性与整闭性

若 $u\in K^\times\setminus V$，则 $u^{-1}\in V$，于是 $u=1/(u^{-1})$，证明 $\operatorname{Frac}V=K$。非单位的集合包含零，对乘任意 $V$ 中元素封闭（积若可逆，两个因子都可逆）。若两个非零非单位为 $a,b$，则 $a/b$ 或 $b/a$ 在 $V$ 中；不妨 $a/b\in V$，从而 $a+b=b(1+a/b)$ 仍非单位。零和取负亦封闭，因此非单位构成真理想，其他任意真理想均由非单位组成，故这是唯一极大理想 $\mathfrak m$。

若 $t\in K\setminus V$ 满足首一整方程，则 $t^{-1}\in\mathfrak m$（否则 $t\in V$）。将方程除以最高次幂，得 $1=-\sum_{i=0}^{n-1}c_i t^{i-n}\in\mathfrak m$，矛盾。因此 $V$ 在 $K$ 中整闭。
