# 逐次应用算子范数界并展开复合的增量
`imp.operator-algebra-proof` · 推出 · strong 边 · 根 `../`

`def.bounded-operator` 有界线性算子 + `prop.linear-hom-operations` 线性映射的运算 + `prop.operator-norm` 算子范数与最小有界常数 + `def.norm` 范数 → `prop.operator-algebra` 算子乘法的范数不等式

复合 $v\circ u$ 是从 $E$ 到 $G$ 的线性映射，且对每个 $x\in E$ 有

$$\|v(ux)\|\le\|v\|\|ux\|\le\|v\|\|u\|\|x\|.$$

因此复合有界。在闭单位球上取上确界便得 $\|vu\|\le\|v\|\|u\|$，定义域为零空间时两边也均为零。

逐点计算可知复合对两因子分别线性。在固定的 $(v,u)$ 处，增量满足

$$\|(v+k)(u+h)-vu\|\le\|v\|\|h\|+\|k\|\|u\|+\|k\|\|h\|,$$

右侧随 $(k,h)\to(0,0)$ 趋于零，故复合联合连续。

当 $E=F=G$ 时，复合是 $B(E)$ 上的结合乘法，以上估计说明算子范数次乘。恒等算子 $I_E$ 由 $I_E x=x$ 给出，是乘法单位元。零空间上 $I_E=0$，范数为零。若 $E\ne\{0\}$，它保持每个单位向量的范数，故范数为 $1$。
