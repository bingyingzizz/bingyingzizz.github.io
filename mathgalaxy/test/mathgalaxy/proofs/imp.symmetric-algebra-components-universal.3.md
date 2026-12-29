# 对称代数与对称多线性映射的万有性质
`imp.symmetric-algebra-components-universal` · 推出 · strong 边 · 根 `../`

`def.symmetric-algebra-module` 交换环上模的对称代数 + `def.symmetric-power-module` 交换环上模的对称幂 + `prop.tensor-algebra-universal` 张量代数的万有性质 + `prop.module-tensor-universal` 张量积对双线性映射万有 + `prop.quotient-module-universal` 商模的泛性质 + `prop.quotient-ring-universal` 商环的泛性质 → `prop.symmetric-algebra-components-universal` 对称代数的齐次分量与万有性质

由张量代数的万有性质，$f:M\to A$ 唯一延拓为 $T_R(M)\to A$。目标交换，故每个生成交换关系映到零，整个生成的双边理想也映到零。记该理想为 $J$。它由二次齐次元生成，不含非零的零次分量，故 $J\cap R=0$。若 $R$ 非零，则 $1\notin J$，由商环的万有性质，原延拓唯一下降到对称代数。下降映射将商单位 $[1]$ 送到原延拓的单位像 $1_A$，并保持标量作用和乘法。若允许零环且 $R=0$，则依含幺

> 续见 proofs/imp.symmetric-algebra-components-universal.4.md
