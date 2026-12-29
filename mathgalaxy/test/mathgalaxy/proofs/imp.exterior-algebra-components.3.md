# 齐次理想与交错关系
`imp.exterior-algebra-components` · 推出 · strong 边 · 根 `../`

`def.exterior-algebra-module` 交换环上模的外代数 + `def.exterior-power-module` 交换环上模的外幂 + `prop.tensor-algebra-universal` 张量代数的万有性质 + `prop.quotient-ring-universal` 商环的泛性质 → `prop.exterior-algebra-components` 外代数的齐次分量与万有性质

给定 $f:M\to A$，由张量代数的万有性质有唯一保幺延拓 $T_R(M)\to A$。它消去 $I$ 当且仅当消去所有生成元 $m\otimes m$，即 $f(m)^2=0$。这恰是由 `prop.quotient-ring-universal` 唯一经过商环分解的条件。若 $R$ 非零，$I$ 的零次分量为零，故 $I$ 是真双边理想；因为商投影与原延拓均为 $R$-线性且保幺，所得到的映射也 $R$-线性且保幺。若 $R$ 为零环，含幺 $R$-模及含幺 $R$-代数只能是零对象，结论直接成立。
