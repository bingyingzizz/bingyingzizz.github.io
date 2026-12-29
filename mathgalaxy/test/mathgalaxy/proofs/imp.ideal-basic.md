# 逐项检验加法与双边吸收性
`imp.ideal-basic` · 推出 · strong 边 · 根 `../`

`def.ideal` 理想 + `def.ring` 环 + `def.ideal-sum-product` 理想的和与积 → `prop.ideal-basic` 理想的交、和、积

含零且对差封闭的子集是加法子群，因为 $-x=0-x$ 且 $x+y=x-(-y)$。

**(i)** $I \cap J$：含零且对差封闭；对 $a \in A$、$x \in I\cap J$ 有 $ax, xa \in I$ 且 $\in J$。

$I+J$ 含零，且 $(x+y)-(x_1+y_1)=(x-x_1)+(y-y_1)\in I+J$，所以它是加法子群；

对 $x + y \in I + J$，$a(x+y) = ax + ay \in I + J$，右乘同理。

包含性：$I = I + 0 \subseteq I + J$，同理 $J$；

若理想 $K \supseteq I \cup J$，则对 $x + y \in I + J$ 有 $x, y \in K$，故 $x + y \in K$，即 $I + J \subseteq K$。

**(ii)** $IJ$ 对加法封闭（两个有限和相加仍是有限和）。零可写成两个零的积，将每项的左因子换成其相反数就得到和的相反数。

> 续见 proofs/imp.ideal-basic.2.md
